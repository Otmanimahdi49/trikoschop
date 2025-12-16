/* ملف script.js */

function orderViaWhatsapp() {
    
    // أولاً: كود تتبع فيسبوك (Pixel Event)
    // هذا الجزء يرسل إشارة لفيسبوك بأن الزائر ضغط على زر الطلب (Lead)
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', {
            value: 199.00,
            currency: 'MAD',
            content_name: 'Winter Collection Bundle',
            content_category: 'Clothing'
        });
    }

    // ثانياً: كود الانتقال للواتساب
    // =======================================================
    // هام جداً: قم بتغيير الرقم في السطر الأسفل لرقمك الحقيقي
    // =======================================================
    var phoneNumber = "212675550386";  // <--- ضع رقمك هنا (بدون علامة +)
    
    // نص الرسالة التي ستصلك
    var message = "مرحباً، أريد طلب باقة القمصان الخمسة (عرض 199 درهم). المرجو تأكيد الطلب.";
    
    // إنشاء الرابط بشكل أوتوماتيكي
    var url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    
    // فتح الواتساب في نافذة جديدة
    window.open(url, '_blank');
}