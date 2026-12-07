from django.db import models


class HashrateUnit(models.TextChoices):
    KH = 'KH', 'KH/s'
    MH = 'MH', 'MH/s'
    GH = 'GH', 'GH/s'
    TH = 'TH', 'TH/s'
    PH = 'PH', 'PH/s'


class MiningNetworkData(models.Model):
    coin = models.OneToOneField(
        'Coin',
        on_delete=models.CASCADE,
        related_name='network_data'
    )

    network_hashrate = models.DecimalField(
        max_digits=40,
        decimal_places=2
    )

    block_reward = models.DecimalField(
        max_digits=20,
        decimal_places=8
    )

    block_time = models.PositiveIntegerField(
        help_text='Среднее время блока в секундах'
    )

    price_usd = models.DecimalField(
        max_digits=20,
        decimal_places=8
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )


class CurrencyRate(models.Model):
    code = models.CharField(
        max_length=10,
        unique=True
    )

    rate = models.DecimalField(
        max_digits=20,
        decimal_places=8
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )


class AsicMedia(models.Model):
    image = models.ImageField(upload_to='asic/galery/', blank=True)

    def str(self):
        return self.pk


class DescriptionParagraph(models.Model):
    text = models.TextField()


class AsicDescription(models.Model):
    name = models.CharField(verbose_name='Заголовок парагрофа', max_length=100, blank=True)
    paragraphs = models.ManyToManyField(DescriptionParagraph, blank=True, verbose_name='Параграфы')

    def __str__(self):
        return self.name


class AsicStatus(models.Model):
    name = models.CharField(verbose_name='Название статуса', max_length=50)
    text_color = models.CharField(verbose_name='Цвет текста', max_length=50)
    bg_color = models.CharField(verbose_name='Цвет фона', max_length=50)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Статус'
        verbose_name_plural = 'Статусы'


class Algorithm(models.Model):
    name = models.CharField(verbose_name="Алгоритм", max_length=100)
    slug = models.SlugField(verbose_name='URL', unique=True, blank=True, null=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Алгоритм"
        verbose_name_plural = "Алгоритмы"


class Brand(models.Model):
    name = models.CharField(verbose_name='Название бренда', max_length=100)
    icon = models.FileField(verbose_name='Иконка бренда', upload_to='brands/icons/', blank=True)
    slug = models.SlugField(verbose_name='URL', unique=True, blank=True, null=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Бренд'
        verbose_name_plural = 'Бренды'


class Coin(models.Model):
    name = models.CharField(verbose_name='Название монеты', max_length=20)
    code = models.CharField(verbose_name='Код монеты (BTC)', max_length=5)
    icon = models.FileField(verbose_name='Иконка монеты', upload_to='coins/icons/', blank=True)
    slug = models.SlugField(verbose_name='URL', unique=True, blank=True, null=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Монета'
        verbose_name_plural = 'Монеты'


class Asic(models.Model):
    name = models.CharField(verbose_name='Название для каталога', max_length=255)
    mini_name = models.CharField(verbose_name='Короткое название (S21 200TH/s)', max_length=50)
    image = models.ImageField(verbose_name='Основное фото', upload_to='images/', blank=True)

    asic_catalog_number = models.PositiveIntegerField(verbose_name='Позиция в каталоге', blank=True, null=True)
    asic_profit_number = models.PositiveIntegerField(verbose_name='Позиция асика в списке самых доходных', blank=True, null=True)

    # communication
    brand = models.ForeignKey(Brand, verbose_name='Производитель', on_delete=models.CASCADE, related_name='brand')
    coin = models.ForeignKey(Coin, verbose_name='Монета', on_delete=models.CASCADE, related_name='coin')
    algo = models.ForeignKey(Algorithm, verbose_name='Алгоритм', on_delete=models.CASCADE, related_name='algo')
    status = models.ManyToManyField(AsicStatus, verbose_name='Статус асика', blank=True)
    same_asics = models.ManyToManyField('self', blank=True, verbose_name='Похожие асики')
    images = models.ManyToManyField(AsicMedia, verbose_name='Фото для галереи', blank=True)
    description = models.ManyToManyField(AsicDescription, verbose_name='Описание асика', blank=True)

    #для главной страницы
    payback = models.IntegerField(verbose_name='Окупаемость в месяцах', blank=True, null=True, default=1)
    profit_day = models.DecimalField(verbose_name='Прибыль в день $', blank=True, null=True, max_digits=10, decimal_places=2)
    ot_nas = models.BooleanField(verbose_name='Рекомендация от нас?', default=False, blank=True, null=True)
    na_zec = models.BooleanField(verbose_name='Асик на ZEC?', default=False, blank=True, null=True)
    na_ltc = models.BooleanField(verbose_name='Асик на LTC?', default=False, blank=True, null=True)

    # properties
    price = models.DecimalField(verbose_name='Цена в USDT', max_digits=10, decimal_places=0)
    power = models.PositiveIntegerField(verbose_name='Потребление в W')
    hash = models.FloatField(verbose_name='Хэшрейт')
    income_multiplier = models.DecimalField(
        verbose_name='Множитель доходности',
        max_digits=10,
        decimal_places=4,
        default=1,
    )
    HASH_UNITS = [
        ('H', 'H/s'),
        ('KH', 'KH/s'),
        ('MH', 'MH/s'),
        ('GH', 'GH/s'),
        ('TH', 'TH/s'),
        ('PH', 'PH/s'),
        ('kS', 'kSol/s')
    ]

    hash_unit = models.CharField(
        verbose_name='Единица хэшрейта',
        max_length=2,
        choices=HASH_UNITS,
        default='TH',
    )
    size = models.CharField(verbose_name='Размер (600x450x350)', max_length=20)
    cooling = models.BooleanField(verbose_name='Воздушное охлаждение?', default=True, blank=True, null=True)

    slug = models.SlugField(verbose_name='URL', unique=True)


    def __str__(self):
        return self.mini_name

    class Meta:
        verbose_name = 'Асик'
        verbose_name_plural = 'Aсики'
        ordering = ['asic_catalog_number']


class Reviews(models.Model):
    author = models.CharField(verbose_name='Просто писать ник тг', max_length=100)
    date = models.DateField(verbose_name='Дата как у поста', editable=True)
    rating = models.FloatField(verbose_name='Рейтинг отзыва', default=5.0)
    text = models.TextField(verbose_name='Текст отзыва')
    link = models.CharField(verbose_name='Сыылка на пост в тг', max_length=255)

    def __str__(self):
        return self.author

    class Meta:
            verbose_name = 'Отзыв'
            verbose_name_plural = 'Отзывы'


class Social(models.Model):
    title = models.CharField(verbose_name='Название соц', max_length=100)
    image = models.FileField(verbose_name='Иконка соц сети', upload_to='socials/', blank=True)
    link = models.CharField(verbose_name='Ссылка на соц сеть', max_length=255)
    background = models.CharField(verbose_name='Цвет фона', max_length=10, blank=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = 'Социальныая сеть'
        verbose_name_plural = 'Социальные сети'


class Address(models.Model):
    city = models.CharField(verbose_name='Название города', max_length=100)
    city_ua = models.CharField(verbose_name='Название города UA', max_length=100, blank=True)
    address = models.CharField(verbose_name='Точный адрес', max_length=255)
    address_ua = models.CharField(verbose_name='Точный адре UA', max_length=255, blank=True)
    address_link = models.CharField(verbose_name='Ссылка на карту', max_length=1000, blank=True, null=True)
    image = models.ImageField(verbose_name='Фото адреса', upload_to='addresses/', blank=True)

    def __str__(self):
        return self.city

    class Meta:
        verbose_name = 'Адрес'
        verbose_name_plural = 'Адреса'


class MediaManagers(models.Model):
    name = models.CharField(verbose_name='Имя Фамилия', max_length=100)
    link = models.CharField(verbose_name='Ссылка', max_length=255)
    img = models.FileField(verbose_name='Иконка соц. сети', upload_to='media-managers/', blank=True)
    profile_image = models.ImageField(verbose_name='Фото менеджера', upload_to='media-managers/', blank=True, null=True)
    job = models.CharField(verbose_name='Название должности', null=True, max_length=100, blank=True)
    img_color = models.CharField(verbose_name='Цвет заднего фона')
    contact_user = models.BooleanField(default=False, verbose_name='Должен быть на странице "Контакты"?', blank=True)
    header_contact = models.BooleanField(default=False, verbose_name='Должен быть виден в Шапке?', blank=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Менеджер'
        verbose_name_plural = 'Менеджера'


class MediaChannels(models.Model):
    name = models.CharField(verbose_name='Назвать как то чтоб не зпутаться', max_length=100)
    link = models.CharField(verbose_name='Ссылка', max_length=255)
    img = models.FileField(verbose_name='Иконка', upload_to='media-managers/', blank=True)
    img_color = models.CharField(verbose_name='Цвет заднего фона')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Канал'
        verbose_name_plural = 'Каналы'


class Contacts(models.Model):
    email = models.EmailField(verbose_name='Почта', max_length=100)
    phone = models.CharField(verbose_name='Телефон', max_length=50)
    address = models.CharField(verbose_name='Адрес', max_length=255)
    INN = models.CharField(verbose_name='Номер, и написать какой, пример: ИНН 7813653834', max_length=100)
    KPP = models.CharField(verbose_name='КПП (КПП 781301001)', max_length=200, blank=True, null=True)
    OGRN = models.CharField(verbose_name='ОГРН (ОГРН 1217800082972)', max_length=200, blank=True, null=True)
    social = models.ManyToManyField(Social, blank=True, verbose_name='Соц сети')
    foregin_address = models.ManyToManyField(Address, blank=True, null=True, related_name='foregin_address', verbose_name='Связанные адреса')

    def __str__(self):
        return 'Контакты'

    class Meta:
        verbose_name = 'Контакты'
        verbose_name_plural = 'Контакты'