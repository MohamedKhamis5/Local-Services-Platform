# دليل مسارات مهارتي

واجهة React على http://localhost:5173 والخادم على http://localhost:3000. الجلسة تستخدم ملف تعريف الارتباط HttpOnly المسمى token. أرسل credentials: include مع الطلبات من المتصفح. القيم التي تبدأ بنقطتين معرّفات MongoDB.

## React

| المسار | من يستخدمه | الوظيفة |
|---|---|---|
| / | الجميع | الرئيسية للزائر والتوجيه حسب الدور للمسجل |
| /signup | زائر | إنشاء حساب عميل أو مهني ثم الدخول |
| /login | زائر | تسجيل الدخول بالبريد |
| /services | عام | البحث والتصفية حسب التخصص والمدينة والسعر |
| /providers/:id | عام | الملف والخدمات والأعمال والحجز للعميل |
| /providers/:id/reviews | عام | تقييمات المهني |
| /notifications | مسجل | الاستفسارات والحجوزات والعروض أو بلاغات الإدارة |
| /dashboard | عميل | إحصائيات وطلبات |
| /profile | عميل | الحساب والحجوزات |
| /create-request | عميل | نشر طلب |
| /my-requests | عميل | قائمة الطلبات |
| /my-requests/:id | عميل | تفاصيل الطلب والعروض |
| /compare/:id | عميل | مقارنة عروض الطلب |
| /booking/:id | طرف الحجز | تحصيل وإتمام أو إلغاء وبلاغ وتقييم |
| /provider-setup | مهني | إعداد الحساب والحجوزات |
| /browse-orders | مهني | الطلبات والدخل |
| /submit-quote/:id | مهني | إرسال عرض للطلب |
| /manage-services | مهني | الخدمات ذات السعر الثابت |
| /portfolio | مهني | معرض الأعمال |
| /admin | مدير | المؤشرات والتقارير |
| /admin/orders | مدير | جميع الطلبات |
| /admin/users | مدير | إدارة الحسابات |
| /admin/disputes | مدير | البلاغات |

المسارات غير المعروفة تعيد التوجيه إلى /. يتجه المهني الجديد إلى إعداد الملف ثم تصفح الطلبات.

## Express

| الطريقة | المسار | الصلاحية والوظيفة |
|---|---|---|
| POST | /api/user/register | عام لإنشاء عميل أو مهني |
| POST | /api/user/login | عام لإنشاء جلسة |
| GET | /api/me | الجلسة الحالية، optional=1 لفحص الزائر |
| GET | /api/user/logout | مسح الجلسة |
| PATCH | /api/user/profile | تعديل حساب المستخدم الحالي |
| GET | /api/providers | عام للمهنيين والخدمات المنشورة |
| GET | /api/providers/:id | عام للملف والمعرض |
| GET | /api/reviews/provider/:id | عام للتقييمات والمتوسط |
| POST | /api/catalog/:id/book | عميل يحجز خدمة ثابتة بالموعد والعنوان |
| POST | /api/services/post | عميل ينشر طلبًا مع صورة اختيارية |
| GET | /api/services/get | مهني، يدعم status=open,quoted |
| GET | /api/services/getbyuser/:id | صاحب الحساب أو مدير |
| GET | /api/services/:id | المالك أو مدير أو مهني لطلب منشور |
| POST | /api/offers | مهني لإرسال عرض |
| GET | /api/offers/service/:serviceId | صاحب الطلب أو مدير |
| GET | /api/offers/mine | عروض المهني الحالي |
| PATCH | /api/offers/:id/accept | مالك الطلب يقبل وينشئ حجزًا |
| PATCH | /api/offers/:id/reject | مالك الطلب يرفض |
| GET | /api/bookings/mine | حجوزات المستخدم |
| PATCH | /api/bookings/:id/pay | العميل يقر بالدفع النقدي |
| PATCH | /api/bookings/:id/receive | المهني يؤكد التحصيل |
| PATCH | /api/bookings/:id/complete | العميل يتم الخدمة بعد التحصيل |
| PATCH | /api/bookings/:id/cancel | أحد الطرفين قبل تسجيل الدفع |
| POST | /api/reviews | العميل يقيّم مرة واحدة بعد الإتمام |
| GET | /api/messages | الرسائل المرسلة والواردة |
| POST | /api/messages | استفسار مهني أو رد المالك |
| GET | /api/fixed-services | خدمات المهني |
| GET | /api/fixed-services/mine | نفس القائمة |
| POST | /api/fixed-services | مهني يضيف خدمة |
| PATCH | /api/fixed-services/:id | المالك يعدّل أو يوقف |
| DELETE | /api/fixed-services/:id | حذف خدمة مملوكة |
| GET | /api/portfolio | أعمال المهني |
| GET | /api/portfolio/mine | نفس القائمة |
| POST | /api/portfolio | رفع مشروع وصور |
| PATCH | /api/portfolio/:id | المالك يعدّل |
| DELETE | /api/portfolio/:id | المالك يحذف |
| GET | /api/getusers | قائمة الحسابات للمدير |
| GET | /api/admin/stats | مدير، days=7 أو 30 أو 90 |
| POST | /api/admin/users | مدير ينشئ حسابًا |
| PATCH | /api/admin/users/:id | مدير يعدّل البيانات أو الدور |
| PATCH | /api/admin/users/:id/state | اعتماد أو رفض أو تعليق أو تحذير أو إعادة تفعيل |
| DELETE | /api/admin/users/:id | مدير يحذف حسابًا آخر بلا حجز نشط |
| POST | /api/disputes | طرف الحجز يرسل بلاغًا |
| GET | /api/disputes | قائمة البلاغات للمدير |
| PATCH | /api/disputes/:id/resolve | مدير يحل البلاغ |
| GET | /uploads/:filename | ملف مرفوع، متاح لمن يملك الرابط |

ترسل الصور في multipart/form-data باسم image بحجم أقصى ٥ ميجابايت للصورة. باقي البيانات JSON. تأكيد النقد لا ينقل أموالًا إلكترونيًا. الإدارة تعتمد الملف يدويًا. لا توجد خدمة خارجية للتحقق من الهوية.
