// Alibaba Product Scraper Service
// Uses RapidAPI or similar scraping service

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const ALIBABA_SCRAPER_HOST = process.env.ALIBABA_SCRAPER_HOST || 'alibaba-scraper.p.rapidapi.com';

export interface AlibabaProduct {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: {
    min: number;
    max: number;
    currency: string;
  };
  minOrder: number;
  supplier: {
    name: string;
    verified: boolean;
    yearsOnAlibaba: number;
  };
  specifications: Record<string, string>;
  url: string;
}

export interface AlibabaSearchResult {
  products: AlibabaProduct[];
  totalResults: number;
  page: number;
  hasMore: boolean;
}

async function makeScraperRequest(
  endpoint: string,
  params: Record<string, string>
): Promise<unknown> {
  if (!RAPIDAPI_KEY) {
    throw new Error('RapidAPI key not configured');
  }

  const url = new URL(`https://${ALIBABA_SCRAPER_HOST}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': ALIBABA_SCRAPER_HOST,
    },
  });

  if (!response.ok) {
    throw new Error(`Scraper API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function searchAlibabaProducts(
  keyword: string,
  page = 1
): Promise<AlibabaSearchResult> {
  try {
    const data = await makeScraperRequest('/search', {
      keyword,
      page: page.toString(),
    });

    // Transform the response to our format
    // Note: Actual response structure depends on the API provider
    const rawProducts = (data as { products?: unknown[] })?.products || [];
    
    const products: AlibabaProduct[] = rawProducts.map((item: unknown) => {
      const p = item as Record<string, unknown>;
      return {
        id: String(p.id || p.productId || ''),
        title: String(p.title || p.name || ''),
        description: String(p.description || ''),
        images: Array.isArray(p.images) ? p.images.map(String) : 
                Array.isArray(p.imageUrls) ? p.imageUrls.map(String) : [],
        price: {
          min: Number(p.priceMin || (p.price as Record<string, unknown>)?.min || 0),
          max: Number(p.priceMax || (p.price as Record<string, unknown>)?.max || 0),
          currency: String(p.currency || 'USD'),
        },
        minOrder: Number(p.minOrder || p.moq || 1),
        supplier: {
          name: String((p.supplier as Record<string, unknown>)?.name || ''),
          verified: Boolean((p.supplier as Record<string, unknown>)?.verified),
          yearsOnAlibaba: Number((p.supplier as Record<string, unknown>)?.years || 0),
        },
        specifications: (p.specifications || {}) as Record<string, string>,
        url: String(p.url || p.productUrl || ''),
      };
    });

    return {
      products,
      totalResults: Number((data as Record<string, unknown>).totalResults || products.length),
      page,
      hasMore: products.length >= 20,
    };
  } catch (error) {
    console.error('Alibaba search error:', error);
    throw error;
  }
}

export async function getAlibabaProductDetails(
  productUrl: string
): Promise<AlibabaProduct | null> {
  try {
    // Extract product ID from URL if needed
    const productId = extractProductId(productUrl);
    
    const data = await makeScraperRequest('/product', {
      url: productUrl,
      productId: productId || '',
    });

    const p = data as Record<string, unknown>;
    
    return {
      id: String(p.id || p.productId || productId || ''),
      title: String(p.title || p.name || ''),
      description: String(p.description || p.details || ''),
      images: Array.isArray(p.images) ? p.images.map(String) : 
              Array.isArray(p.imageUrls) ? p.imageUrls.map(String) : [],
      price: {
        min: Number(p.priceMin || (p.price as Record<string, unknown>)?.min || 0),
        max: Number(p.priceMax || (p.price as Record<string, unknown>)?.max || 0),
        currency: String(p.currency || 'USD'),
      },
      minOrder: Number(p.minOrder || p.moq || 1),
      supplier: {
        name: String((p.supplier as Record<string, unknown>)?.name || ''),
        verified: Boolean((p.supplier as Record<string, unknown>)?.verified),
        yearsOnAlibaba: Number((p.supplier as Record<string, unknown>)?.years || 0),
      },
      specifications: (p.specifications || {}) as Record<string, string>,
      url: productUrl,
    };
  } catch (error) {
    console.error('Alibaba product details error:', error);
    return null;
  }
}

function extractProductId(url: string): string | null {
  // Try to extract product ID from various Alibaba URL formats
  const patterns = [
    /product\/(\d+)/,
    /productId=(\d+)/,
    /\/(\d+)\.html/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return null;
}

// Mock data for development/testing when API is not available
export function getMockAlibabaProducts(): AlibabaProduct[] {
  return [
    {
      id: 'mock-1',
      title: 'Wireless Bluetooth Earbuds TWS 5.0',
      description: 'High quality wireless earbuds with noise cancellation',
      images: [
        'https://via.placeholder.com/600x600/f97316/ffffff?text=Earbuds',
      ],
      price: { min: 5.50, max: 12.00, currency: 'USD' },
      minOrder: 10,
      supplier: { name: 'Shenzhen Tech Co.', verified: true, yearsOnAlibaba: 5 },
      specifications: { 'Bluetooth Version': '5.0', 'Battery': '300mAh' },
      url: 'https://alibaba.com/product/mock-1',
    },
    {
      id: 'mock-2',
      title: 'Smart Watch Fitness Tracker',
      description: 'Multi-function smart watch with heart rate monitor',
      images: [
        'https://via.placeholder.com/600x600/f97316/ffffff?text=Watch',
      ],
      price: { min: 8.00, max: 25.00, currency: 'USD' },
      minOrder: 5,
      supplier: { name: 'Guangzhou Electronics', verified: true, yearsOnAlibaba: 8 },
      specifications: { 'Screen': '1.3 inch', 'Water Resistant': 'IP67' },
      url: 'https://alibaba.com/product/mock-2',
    },
  ];
}
