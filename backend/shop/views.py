from rest_framework import pagination
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet

from django.db.models import F
from rest_framework import filters

from .models import Asic, Reviews, Contacts, Brand, Coin, Algorithm, MediaManagers, MediaChannels
from .serializers import (
    AsicSerializer, ReviewsSerializer, ContactsSerializer, BrandSerializer, CoinSerializer, AlgorithmSerializer,
    MediaManagersSerializer, MediaChannelsSerializer
)
from django_filters.rest_framework import DjangoFilterBackend
from .filters import AsicFilter
from django.db.models import Avg, Min, Max

from decimal import Decimal
from rest_framework.decorators import action
from .services.profitability import calculate_income_day
from .services.rates import get_all_rates

import requests

CHAT_ID = '8746990046'
BOT_TOKEN = '8609421969:AAEsDg9AAdoeLWCB5P3nH2tDyjv8nLYbEuY'


class AsicPagination(pagination.PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 100


class RatesView(APIView):

    def get(self, request):

        try:
            rates = get_all_rates()

            return Response({
                'BTC_USD': str(
                    rates['BTC_USD']
                ),

                'ETH_USD': str(
                    rates['ETH_USD']
                ),

                'ZEC_USD': str(
                    rates['ZEC_USD']
                ),

                'LTC_USD': str(
                    rates['LTC_USD']
                ),

                'DOGE_USD': str(
                    rates['DOGE_USD']
                ),

                'KAS_USD': str(
                    rates['KAS_USD']
                ),

                'USD_UAH': str(
                    rates['USD_UAH']
                ),
            })

        except Exception as e:

            print(
                'RATES ERROR:',
                e
            )

            return Response(
                {
                    'detail': (
                        'Не удалось получить курсы'
                    )
                },
                status=500
            )


class AsicViewSet(ModelViewSet):
    queryset = Asic.objects.select_related(
        'brand',
        'coin',
        'algo'
    ).all()

    serializer_class = AsicSerializer

    filter_backends = [
        DjangoFilterBackend
    ]

    filterset_class = AsicFilter

    pagination_class = AsicPagination

    lookup_field = 'slug'

    ordering_fields = ['price', 'asic_catalog_number']

    ordering = [
        F('asic_catalog_number').asc(nulls_last=True),
        'id'
    ]

    @action(
        detail=True,
        methods=['get'],
        url_path='income'
    )
    def income(self, request, slug=None):

        asic = self.get_object()

        try:
            income = calculate_income_day(
                asic
            )

            data = {
                'id': asic.id,
                'slug': asic.slug,
                'name': asic.name,
                'mini_name': asic.mini_name,

                'coin': {
                    'code': asic.coin.code,
                    'name': asic.coin.name,
                },

                'income_day': {
                    'usd': str(
                        income['usd'].quantize(
                            Decimal('0.01')
                        )
                    ),

                    'uah': str(
                        income['uah'].quantize(
                            Decimal('0.01')
                        )
                    ),
                }
            }

            # Для BTC можем вернуть ещё BTC/day
            if income['coin'] is not None:
                data['income_day']['coin'] = str(
                    income['coin'].quantize(
                        Decimal('0.00000001')
                    )
                )

            return Response(data)

        except Exception as e:

            print(
                f'PROFITABILITY ERROR '
                f'{asic.mini_name}: {e}'
            )

            return Response(
                {
                    'detail': (
                        'Не удалось рассчитать '
                        'доходность ASIC'
                    )
                },
                status=500
            )


class AsicCalcViewSet(ModelViewSet):
    queryset = Asic.objects.all()
    serializer_class = AsicSerializer
    lookup_field = 'slug'


class ReviewsViewSet(ModelViewSet):
    queryset = Reviews.objects.all()
    serializer_class = ReviewsSerializer


class ContactsAPIView(APIView):
    def get(self, request):
        contact = Contacts.objects.last()
        managers = MediaManagers.objects.all()
        channels = MediaChannels.objects.all()

        context = {
            'contacts': ContactsSerializer(contact, many=False, context={'request': request}).data,
            'managers': MediaManagersSerializer(managers, many=True, context={'request': request}).data,
            'channels': MediaChannelsSerializer(channels, many=True, context={'request': request}).data,
        }

        return Response(context)



class AsicCountView(APIView):
    def get(self, request):
        count = Asic.objects.count()
        return Response({'asic_count': count})


class ReviewsCountView(APIView):
    def get(self, request):
        count = Reviews.objects.count()
        avg_rating = Reviews.objects.aggregate(avg_rating=Avg('rating'))['avg_rating']

        return Response({
            'reviews_count': count,
            'avg_rating': avg_rating or 0,
        })


class SendTelegram(APIView):
    def post(self, request):
        name = request.data.get('name')
        phone = request.data.get('phone')

        text = f"""
        Новая заявка:

        Имя: {name}
        Телефон: {phone}
        """

        url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"

        requests.post(url, data={
            "chat_id": CHAT_ID,
            "text": text
        })

        return Response({"status": "ok"})


class CatalogFilterAPIView(APIView):
    def get(self, request):
        brands = Brand.objects.all()
        coins = Coin.objects.all()
        algos = Algorithm.objects.all()

        context = {
            'brands': BrandSerializer(brands, many=True, context={'request': request}).data,
            'coins': CoinSerializer(coins, many=True, context={'request': request}).data,
            'algos': AlgorithmSerializer(algos, many=True, context={'request': request}).data
        }

        return Response(context)


class MinMaxAsicPriceAPIView(APIView):
    def get(self, request):
        asic = Asic.objects.all()
        min_price = Asic.objects.aggregate(min_price=Min('price'))['min_price']
        max_price = Asic.objects.aggregate(max_price=Max('price'))['max_price']

        return Response({'min_price': min_price, 'max_price': max_price})


class MediaManagersAPIView(APIView):
    def get(self, request):
        qr = MediaManagers.objects.all()
        serializer = MediaManagersSerializer(qr, many=True, context={'request': request})
        return Response(serializer.data)