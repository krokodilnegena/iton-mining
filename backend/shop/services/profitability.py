from decimal import Decimal

import requests
from django.core.cache import cache


MEMPOOL_BASE_URL = 'https://mempool.space/api'

NBU_URL = (
    'https://bank.gov.ua/'
    'NBUStatService/v1/statdirectory/exchange'
)


# Эталонный BTC ASIC, относительно которого
# считаем доходность всех НЕ-BTC ASIC
REFERENCE_BTC_HASHRATE = Decimal('300')


def get_btc_data():
    """
    Получаем актуальные данные для расчета BTC:

    - текущую сложность сети Bitcoin
    - текущую высоту блока
    - цену BTC/USD
    - курс USD/UAH

    Результат кэшируется на 5 минут.
    """

    cache_key = 'btc_profitability_data'

    cached_data = cache.get(cache_key)

    if cached_data:
        return cached_data

    # ------------------------------------
    # 1. Текущая сложность сети Bitcoin
    # ------------------------------------

    difficulty_response = requests.get(
        f'{MEMPOOL_BASE_URL}/v1/mining/hashrate/3d',
        timeout=10
    )

    difficulty_response.raise_for_status()

    difficulty_data = difficulty_response.json()

    difficulty = Decimal(
        str(difficulty_data['currentDifficulty'])
    )

    # ------------------------------------
    # 2. Текущая высота блока
    # ------------------------------------

    height_response = requests.get(
        f'{MEMPOOL_BASE_URL}/blocks/tip/height',
        timeout=10
    )

    height_response.raise_for_status()

    block_height = int(
        height_response.text
    )

    # ------------------------------------
    # 3. Текущая цена BTC в USD
    # ------------------------------------

    price_response = requests.get(
        f'{MEMPOOL_BASE_URL}/v1/prices',
        timeout=10
    )

    price_response.raise_for_status()

    price_data = price_response.json()

    btc_usd = Decimal(
        str(price_data['USD'])
    )

    # ------------------------------------
    # 4. Курс USD / UAH
    # ------------------------------------

    usd_uah_response = requests.get(
        NBU_URL,
        params={
            'valcode': 'USD',
            'json': ''
        },
        timeout=10
    )

    usd_uah_response.raise_for_status()

    usd_uah_data = usd_uah_response.json()

    usd_uah = Decimal(
        str(usd_uah_data[0]['rate'])
    )

    # ------------------------------------
    # Собираем результат
    # ------------------------------------

    data = {
        'difficulty': difficulty,
        'block_height': block_height,
        'btc_usd': btc_usd,
        'usd_uah': usd_uah,
    }

    # 5 минут
    cache.set(
        cache_key,
        data,
        300
    )

    return data


def get_bitcoin_block_reward(block_height):
    """
    Рассчитывает текущую награду
    Bitcoin за блок.

    Halving происходит каждые
    210000 блоков.
    """

    halvings = (
        block_height // 210000
    )

    reward = (
        Decimal('50')
        / (
            Decimal('2')
            ** halvings
        )
    )

    return reward


def calculate_btc_income_by_hashrate(hashrate_th):
    """
    Рассчитывает доход BTC ASIC
    по переданному хешрейту в TH/s.

    Например:

    calculate_btc_income_by_hashrate(300)

    рассчитает текущий доход
    BTC ASIC мощностью 300 TH/s.
    """

    data = get_btc_data()

    difficulty = data['difficulty']
    block_height = data['block_height']
    btc_usd = data['btc_usd']
    usd_uah = data['usd_uah']

    # ------------------------------------
    # TH/s -> H/s
    # ------------------------------------

    hashrate = (
        Decimal(str(hashrate_th))
        * Decimal('1000000000000')
    )

    # ------------------------------------
    # Текущая награда за блок
    # ------------------------------------

    block_reward = (
        get_bitcoin_block_reward(
            block_height
        )
    )

    # ------------------------------------
    # Количество хешей,
    # необходимое статистически
    # для нахождения блока
    # ------------------------------------

    hashes_per_block = (
        difficulty
        * Decimal(2 ** 32)
    )

    # ------------------------------------
    # Секунд в сутках
    # ------------------------------------

    seconds_per_day = Decimal('86400')

    # ------------------------------------
    # Сколько блоков статистически
    # приходится на наш хешрейт
    # ------------------------------------

    blocks_per_day = (
        hashrate
        * seconds_per_day
        / hashes_per_block
    )

    # ------------------------------------
    # BTC / сутки
    # ------------------------------------

    btc_day = (
        blocks_per_day
        * block_reward
    )

    # ------------------------------------
    # USD / сутки
    # ------------------------------------

    usd_day = (
        btc_day
        * btc_usd
    )

    # ------------------------------------
    # UAH / сутки
    # ------------------------------------

    uah_day = (
        usd_day
        * usd_uah
    )

    return {
        'btc': btc_day,
        'usd': usd_day,
        'uah': uah_day,

        # Дополнительная информация,
        # если потом понадобится
        'btc_price_usd': btc_usd,
        'usd_uah': usd_uah,
    }


def calculate_btc_income_day(asic):
    """
    Расчет доходности конкретного BTC ASIC.

    ВАЖНО:
    asic.hash должен быть в TH/s.

    Например:
    hash = 200
    означает 200 TH/s.
    """

    return calculate_btc_income_by_hashrate(
        asic.hash
    )


def calculate_income_day(asic):
    """
    Главная функция расчета доходности.

    Если ASIC майнит BTC:
        рассчитываем реальную доходность
        по его собственному хешрейту.

    Если ASIC майнит НЕ BTC:
        берем актуальный доход
        эталонного BTC ASIC 300 TH/s
        и умножаем его на
        asic.income_multiplier.
    """

    coin_code = (
        asic.coin.code
        .strip()
        .upper()
    )

    # ====================================
    # BTC
    # ====================================

    if coin_code == 'BTC':

        income = calculate_btc_income_day(
            asic
        )

        return {
            'usd': income['usd'],
            'uah': income['uah'],

            # Для BTC мы реально знаем,
            # сколько BTC добывается
            'coin': income['btc'],
        }

    # ====================================
    # НЕ BTC
    # ====================================

    # Сначала считаем актуальный доход
    # эталонного BTC ASIC 300 TH/s
    reference_income = (
        calculate_btc_income_by_hashrate(
            REFERENCE_BTC_HASHRATE
        )
    )

    multiplier = Decimal(
        str(asic.income_multiplier)
    )

    # Актуальный доход эталона
    # умножаем на ручной коэффициент ASIC
    usd_day = (
        reference_income['usd']
        * multiplier
    )

    uah_day = (
        reference_income['uah']
        * multiplier
    )

    return {
        'usd': usd_day,
        'uah': uah_day,

        # Количество LTC/DOGE/KAS и т.д.
        # мы математически не рассчитываем
        'coin': None,
    }