from decimal import Decimal

import requests
from django.core.cache import cache


COINGECKO_URL = (
    'https://api.coingecko.com/api/v3/simple/price'
)

NBU_URL = (
    'https://bank.gov.ua/'
    'NBUStatService/v1/statdirectory/exchange'
)


def get_crypto_rates():
    """
    Получаем цены криптовалют в USD.

    Один запрос сразу для:
    BTC
    ETH
    LTC
    DOGE
    KAS

    Кэш: 5 минут.
    """

    cache_key = 'crypto_usd_rates'

    cached_data = cache.get(cache_key)

    if cached_data:
        return cached_data

    response = requests.get(
        COINGECKO_URL,
        params={
            'ids': (
                'bitcoin,'
                'ethereum,'
                'zcash,'
                'litecoin,'
                'dogecoin,'
                'kaspa'
            ),
            'vs_currencies': 'usd',
        },
        timeout=10,
    )

    response.raise_for_status()

    data = response.json()

    rates = {
        'BTC_USD': Decimal(
            str(data['bitcoin']['usd'])
        ),

        'ETH_USD': Decimal(
            str(data['ethereum']['usd'])
        ),

        'ZEC_USD': Decimal(
            str(data['zcash']['usd'])
        ),

        'LTC_USD': Decimal(
            str(data['litecoin']['usd'])
        ),

        'DOGE_USD': Decimal(
            str(data['dogecoin']['usd'])
        ),

        'KAS_USD': Decimal(
            str(data['kaspa']['usd'])
        ),
    }

    # 5 минут
    cache.set(
        cache_key,
        rates,
        300
    )

    return rates


def get_usd_uah_rate():
    """
    Получаем официальный курс USD/UAH
    из API НБУ.

    Кэш: 1 час.
    """

    cache_key = 'usd_uah_rate'

    cached_rate = cache.get(cache_key)

    if cached_rate:
        return cached_rate

    response = requests.get(
        NBU_URL,
        params={
            'valcode': 'USD',
            'json': '',
        },
        timeout=10,
    )

    response.raise_for_status()

    data = response.json()

    rate = Decimal(
        str(data[0]['rate'])
    )

    # 1 час
    cache.set(
        cache_key,
        rate,
        3600
    )

    return rate


def get_all_rates():
    """
    Возвращает все необходимые
    фронтенду курсы.
    """

    crypto = get_crypto_rates()
    usd_uah = get_usd_uah_rate()

    return {
        **crypto,
        'USD_UAH': usd_uah,
    }