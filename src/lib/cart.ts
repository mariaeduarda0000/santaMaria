export interface CartItem {
  id: number;
  badge: string;
  anvisa: string;
  nome: string;
  detalhes: string;
  extra: string;
  preco: number;
  unitario: string;
  qtd: number;
  exigeReceita?: boolean;
}

const STORAGE_KEY = 'santamaria_carrinho';

export function getCartItems(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('cart-updated'));
}

export function addToCart(novoItem: CartItem) {
  const atual = getCartItems();
  const existente = atual.find((item) => item.id === novoItem.id);

  if (existente) {
    existente.qtd += novoItem.qtd;
  } else {
    atual.push(novoItem);
  }

  saveCartItems(atual);
}

export function getCartCount(): number {
  return getCartItems().reduce((acc, item) => acc + item.qtd, 0);
}