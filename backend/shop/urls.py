from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    AsicViewSet, AsicCountView, ReviewsCountView, ReviewsViewSet, ContactsAPIView, SendTelegram, RatesView, CatalogFilterAPIView,
    MinMaxAsicPriceAPIView, MediaManagersAPIView, AsicCalcViewSet
)

router = DefaultRouter()
router.register(r'asic', AsicViewSet, basename='asic')
router.register(r'asic-calc', AsicCalcViewSet, basename='asic-calc')
router.register(r'review', ReviewsViewSet, basename='review')


urlpatterns = [
    path('asic-count/', AsicCountView.as_view(), name='asic_count'),
    path('review-count/', ReviewsCountView.as_view(), name='review_count'),
    path('contacts-info/', ContactsAPIView.as_view(), name='contact_info'),
    path('telegram-send/', SendTelegram.as_view(), name='send_telegram'),
    path('rates/', RatesView.as_view(), name='rates'),
    path('catalog-filter/', CatalogFilterAPIView.as_view(), name='catalog_filter'),
    path('minmax-price/', MinMaxAsicPriceAPIView.as_view(), name='minmax_price'),
    path('media-managers/', MediaManagersAPIView.as_view(), name='media_managers'),
] + router.urls