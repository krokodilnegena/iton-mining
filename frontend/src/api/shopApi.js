import api from "./base";


export async function AsicDetail(slug) {
    const response = await api.get(`/asic/${slug}/`)
    return response.data
}


export async function AsicCount() {
    const response = await api.get('/asic-count/')
    return response.data
}


export async function ReviewList() {
    const response = await api.get('/review/')
    return response.data
}


export async function ReviewCount() {
    const response = await api.get('/review-count/')
    return response.data
}


export async function GetContact() {
    const response = await api.get('/contacts-info/')
    return response.data
}


export async function SendTelegram({name, phone}) {
    const response = await api.post(
        '/telegram-send/',
        {name, phone}
    )

    return response.data
}


// Список ASIC для калькулятора
export async function getAsicCalculatorList() {
    const response = await api.get('/asic-calc/')
    return response.data
}


// Доходность конкретного ASIC
export async function getAsicIncome(slug) {
    const response = await api.get(
        `/asic/${slug}/income/`
    )

    return response.data
}

export async function getRates() {
    const response = await api.get('/rates/')

    return response.data
}

export async function CatalogFilter() {
    const response = await api.get('/catalog-filter/')
    
    return response.data
}

function buildAsicParams(filters, page) {
    return {
        brand:
            filters.brands.length
                ? filters.brands.join(',')
                : undefined,
        
        coin:
            filters.coins.length
                ? filters.coins.join(',')
                : undefined,
        
        algo:
            filters.algos.length
                ? filters.algos.join(',')
                : undefined,

        min_price:
            filters.minPrice !== ""
                ? filters.minPrice
                : undefined,

        max_price: 
            filters.maxPrice !== ""
                ? filters.maxPrice
                : undefined,

        ordering: 
            filters.ordering !== ""
                ? filters.ordering
                : undefined,
        
        page: page,
    }
}

export async function AsicList(filters, page = 1) {
   const response = await api.get("/asic/", {
    params: buildAsicParams(filters, page),
  });

  return response.data;
}


export async function MinMaxAsicPrice() {
    const response = await api.get('/minmax-price/')
    return response.data
}


export async function GetManagers() {
    const response = await api.get('/media-managers/')
    return response.data
}