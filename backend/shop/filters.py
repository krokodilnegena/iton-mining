import django_filters
from .models import Asic


class CharInFilter(django_filters.BaseInFilter, django_filters.CharFilter):
    pass


class AsicFilter(django_filters.FilterSet):
    brand = CharInFilter(field_name='brand__slug', lookup_expr='in')
    coin = CharInFilter(field_name='coin__slug', lookup_expr='in')
    algo = CharInFilter(field_name='algo__slug', lookup_expr='in')

    min_price = django_filters.NumberFilter(field_name="price", lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name="price", lookup_expr='lte')

    ordering = django_filters.OrderingFilter(
        fields=(
            ('price', 'price'),
        ),
    )

    class Meta:
        model = Asic
        fields = ['brand', 'coin', 'algo']