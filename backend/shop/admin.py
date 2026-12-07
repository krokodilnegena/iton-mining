from django.contrib import admin
from .models import (
    AsicStatus, Brand, Coin, Asic, Algorithm, AsicMedia,
    AsicDescription, DescriptionParagraph, Reviews, Social, Contacts, Address, MediaManagers, MediaChannels
)


@admin.register(Asic)
class AsicAdmin(admin.ModelAdmin):
    list_display = ('mini_name', 'id', 'price', 'income_multiplier', 'asic_catalog_number', 'asic_profit_number', 'payback', 'profit_day')
    list_editable = ('price', 'income_multiplier', 'asic_catalog_number', 'asic_profit_number', 'payback', 'profit_day')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Brand)
class AsicAdmin(admin.ModelAdmin):
    list_display = ('name',)
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Coin)
class AsicAdmin(admin.ModelAdmin):
    list_display = ('name',)
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Algorithm)
class AsicAdmin(admin.ModelAdmin):
    list_display = ('name',)
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Reviews)
class ReviewsAdmin(admin.ModelAdmin):
    list_display = ('id', 'author', 'date', 'rating', 'link', )
    list_editable = ('author', 'date', 'rating', 'link', )


admin.site.register(AsicStatus)
admin.site.register(AsicMedia)
admin.site.register(AsicDescription)
admin.site.register(DescriptionParagraph)
admin.site.register(Social)
admin.site.register(Contacts)
admin.site.register(Address)
admin.site.register(MediaManagers)
admin.site.register(MediaChannels)

