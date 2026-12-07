from decimal import Decimal
from rest_framework import serializers

from .services.profitability import calculate_income_day

from .models import Asic, Reviews, Contacts, Coin, Algorithm, Brand, MediaManagers, MediaChannels


class AsicSerializer(serializers.ModelSerializer):

    class Meta:
        model = Asic

        fields = [
            'id',
            'name',
            'mini_name',
            'image',
            'images',
            'price',
            'power',
            'hash',
            'hash_unit',
            'income_multiplier',
            'size',
            'slug',
            'brand',
            'coin',
            'algo',
            'status',
            'same_asics',
            'description',
            'asic_catalog_number',
            'asic_profit_number',
            'cooling',
            'payback',
            'profit_day',
            'ot_nas',
            'na_zec',
            'na_ltc',
        ]

        depth = 2


class ReviewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reviews
        fields = ['id', 'author', 'date', 'rating', 'text', 'link']


class ContactsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contacts
        fields = '__all__'
        depth = 2


class CoinSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coin
        fields = '__all__'


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = '__all__'


class AlgorithmSerializer(serializers.ModelSerializer):
    class Meta:
        model = Algorithm
        fields = '__all__'


class MediaManagersSerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaManagers
        fields = '__all__'


class MediaChannelsSerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaChannels
        fields = '__all__'