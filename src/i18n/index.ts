export type Language = 'en' | 'es' | 'fr' | 'ar' | 'ur' | 'ru';

export const languages: Record<Language, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  ar: 'العربية',
  ur: 'اردو',
  ru: 'Русский'
};

export const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.browse': 'Browse Parts',
    'nav.sell': 'Sell Parts',
    'nav.signin': 'Sign In',
    'nav.signup': 'Sign Up',
    'nav.profile': 'Profile',
    'nav.orders': 'Orders',
    'nav.signout': 'Sign Out'
  },
  es: {
    'nav.browse': 'Buscar Partes',
    'nav.sell': 'Vender Partes',
    'nav.signin': 'Iniciar Sesión',
    'nav.signup': 'Registrarse',
    'nav.profile': 'Perfil',
    'nav.orders': 'Pedidos',
    'nav.signout': 'Cerrar Sesión'
  },
  fr: {
    'nav.browse': 'Parcourir',
    'nav.sell': 'Vendre',
    'nav.signin': 'Connexion',
    'nav.signup': "S'inscrire",
    'nav.profile': 'Profil',
    'nav.orders': 'Commandes',
    'nav.signout': 'Déconnexion'
  },
  ar: {
    'nav.browse': 'تصفح القطع',
    'nav.sell': 'بيع القطع',
    'nav.signin': 'تسجيل الدخول',
    'nav.signup': 'إنشاء حساب',
    'nav.profile': 'الملف الشخصي',
    'nav.orders': 'الطلبات',
    'nav.signout': 'تسجيل الخروج'
  },
  ur: {
    'nav.browse': 'پرزے براؤز کریں',
    'nav.sell': 'پرزے فروخت کریں',
    'nav.signin': 'سائن ان',
    'nav.signup': 'سائن اپ',
    'nav.profile': 'پروفائل',
    'nav.orders': 'آرڈرز',
    'nav.signout': 'سائن آؤٹ'
  },
  ru: {
    'nav.browse': 'Просмотр запчастей',
    'nav.sell': 'Продать запчасти',
    'nav.signin': 'Войти',
    'nav.signup': 'Регистрация',
    'nav.profile': 'Профиль',
    'nav.orders': 'Заказы',
    'nav.signout': 'Выйти'
  }
};