import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface Translations {
    [key: string]: {
        [key: string]: string;
    };
}

@Injectable({
    providedIn: 'root'
})
export class TranslationService {
    private currentLang = new BehaviorSubject<string>('en');
    public currentLang$ = this.currentLang.asObservable();

    private translations: Translations = {
        en: {
            // Menu items
            'menu.home': 'Home',
            'menu.dashboard': 'Dashboard',
            'menu.uiComponents': 'UI Components',
            'menu.formLayout': 'Form Layout',
            'menu.input': 'Input',
            'menu.button': 'Button',
            'menu.table': 'Table',
            'menu.list': 'List',
            'menu.tree': 'Tree',
            'menu.panel': 'Panel',
            'menu.overlay': 'Overlay',
            'menu.media': 'Media',
            'menu.menu': 'Menu',
            'menu.message': 'Message',
            'menu.file': 'File',
            'menu.chart': 'Chart',
            'menu.timeline': 'Timeline',
            'menu.misc': 'Misc',
            'menu.pages': 'Pages',
            'menu.landing': 'Landing',
            'menu.auth': 'Auth',
            'menu.login': 'Login',
            'menu.error': 'Error',
            'menu.accessDenied': 'Access Denied',
            'menu.crud': 'Crud',
            'menu.notFound': 'Not Found',
            'menu.empty': 'Empty',
            'menu.hierarchy': 'Hierarchy',
            'menu.submenu': 'Submenu',
            'menu.getStarted': 'Get Started',
            'menu.documentation': 'Documentation',
            'menu.viewSource': 'View Source',
            
            // Topbar
            'topbar.calendar': 'Calendar',
            'topbar.messages': 'Messages',
            'topbar.profile': 'Profile',
            
            // Common
            'common.search': 'Search',
            'common.save': 'Save',
            'common.cancel': 'Cancel',
            'common.delete': 'Delete',
            'common.edit': 'Edit',
            'common.close': 'Close',
            'common.submit': 'Submit',
            'common.back': 'Back',
            'common.next': 'Next',
            'common.previous': 'Previous',
            'common.confirm': 'Confirm',
            'common.yes': 'Yes',
            'common.no': 'No'
        },
        ar: {
            // Menu items
            'menu.home': 'الرئيسية',
            'menu.dashboard': 'لوحة التحكم',
            'menu.uiComponents': 'مكونات الواجهة',
            'menu.formLayout': 'تخطيط النموذج',
            'menu.input': 'الإدخال',
            'menu.button': 'الأزرار',
            'menu.table': 'الجدول',
            'menu.list': 'القائمة',
            'menu.tree': 'الشجرة',
            'menu.panel': 'اللوحة',
            'menu.overlay': 'الطبقة المنبثقة',
            'menu.media': 'الوسائط',
            'menu.menu': 'القائمة',
            'menu.message': 'الرسائل',
            'menu.file': 'الملف',
            'menu.chart': 'الرسم البياني',
            'menu.timeline': 'الجدول الزمني',
            'menu.misc': 'متنوع',
            'menu.pages': 'الصفحات',
            'menu.landing': 'الصفحة الرئيسية',
            'menu.auth': 'المصادقة',
            'menu.login': 'تسجيل الدخول',
            'menu.error': 'خطأ',
            'menu.accessDenied': 'تم رفض الوصول',
            'menu.crud': 'إنشاء وقراءة وتحديث وحذف',
            'menu.notFound': 'غير موجود',
            'menu.empty': 'فارغ',
            'menu.hierarchy': 'التسلسل الهرمي',
            'menu.submenu': 'قائمة فرعية',
            'menu.getStarted': 'ابدأ',
            'menu.documentation': 'التوثيق',
            'menu.viewSource': 'عرض المصدر',
            
            // Topbar
            'topbar.calendar': 'التقويم',
            'topbar.messages': 'الرسائل',
            'topbar.profile': 'الملف الشخصي',
            
            // Common
            'common.search': 'بحث',
            'common.save': 'حفظ',
            'common.cancel': 'إلغاء',
            'common.delete': 'حذف',
            'common.edit': 'تعديل',
            'common.close': 'إغلاق',
            'common.submit': 'إرسال',
            'common.back': 'رجوع',
            'common.next': 'التالي',
            'common.previous': 'السابق',
            'common.confirm': 'تأكيد',
            'common.yes': 'نعم',
            'common.no': 'لا'
        }
    };

    constructor() {
        // Load saved language from localStorage
        const savedLang = localStorage.getItem('appLanguage');
        if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
            this.currentLang.next(savedLang);
        }
    }

    setLanguage(lang: string): void {
        if (lang === 'en' || lang === 'ar') {
            this.currentLang.next(lang);
            localStorage.setItem('appLanguage', lang);
        }
    }

    getCurrentLanguage(): string {
        return this.currentLang.value;
    }

    translate(key: string): string {
        const lang = this.currentLang.value;
        return this.translations[lang]?.[key] || key;
    }

    // Observable for reactive translations
    getTranslation(key: string): Observable<string> {
        return new Observable(observer => {
            const subscription = this.currentLang$.subscribe(lang => {
                observer.next(this.translations[lang]?.[key] || key);
            });
            return () => subscription.unsubscribe();
        });
    }

    // Add or update translations dynamically
    addTranslations(lang: string, translations: { [key: string]: string }): void {
        if (!this.translations[lang]) {
            this.translations[lang] = {};
        }
        this.translations[lang] = { ...this.translations[lang], ...translations };
    }
}