import { useState, useMemo, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from "recharts";
import {
  LayoutDashboard, ShoppingCart, Wallet, CalendarDays, MoreHorizontal, Truck, Users, Settings as Cog,
  CreditCard, Lock, Plus, X, Trash2, Check, TrendingUp, TrendingDown, ArrowDownLeft, ArrowUpRight,
  Smartphone, Bell, Package, ChevronRight, ChevronLeft, ShieldCheck, Delete as Backspace, Minus,
  BarChart3, Download, Share2, Globe, Gift,
  Menu, Search, FileText, Receipt, Landmark, Warehouse, Boxes, ClipboardList, PackageCheck, Undo2, FileSignature, Sparkles, Clock, UserX,
  Banknote, BookOpen, Printer, Star, LogOut, Palette, ArrowLeftRight, ChevronDown, Calculator, Send, Crown, Pencil, Coins,
} from "lucide-react";

/* ───────────── Réglages commerciaux (à modifier ici) ───────────── */
const PRICE = 12700;          // prix de l'abonnement annuel
const PRICE_CUR = "FCFA";     // devise du prix
const TRIAL_DAYS = 30;        // jours d'essai gratuit (0 = pas d'essai)
const STORE_KEY = "kassa:v3"; // clé de sauvegarde

/* ───────────── Traductions : [fr, en, es, pt, ar, zh, hi, de, ja, tr] ───────────── */
const LANGS = [
  { k: "fr", n: "Français", loc: "fr-FR" }, { k: "en", n: "English", loc: "en-US" },
  { k: "es", n: "Español", loc: "es-ES" }, { k: "pt", n: "Português", loc: "pt-BR" },
  { k: "ar", n: "العربية", loc: "ar-MA" }, { k: "zh", n: "中文", loc: "zh-CN" },
  { k: "hi", n: "हिन्दी", loc: "hi-IN" }, { k: "de", n: "Deutsch", loc: "de-DE" },
  { k: "ja", n: "日本語", loc: "ja-JP" }, { k: "tr", n: "Türkçe", loc: "tr-TR" },
];
const ROWS = [
  ["Aujourd'hui", "Today", "Hoy", "Hoje", "اليوم", "今天", "आज"],
  ["Demain", "Tomorrow", "Mañana", "Amanhã", "غدًا", "明天", "कल"],
  ["Hier", "Yesterday", "Ayer", "Ontem", "أمس", "昨天", "बीता कल"],
  ["Choisissez votre langue", "Choose your language", "Elige tu idioma", "Escolha seu idioma", "اختر لغتك", "选择您的语言", "अपनी भाषा चुनें"],
  ["Continuer", "Continue", "Continuar", "Continuar", "متابعة", "继续", "जारी रखें"],
  ["Bienvenue 👋", "Welcome 👋", "Bienvenido 👋", "Bem-vindo 👋", "مرحبًا 👋", "欢迎 👋", "स्वागत है 👋"],
  ["Configurez votre espace en 1 minute.", "Set up your space in 1 minute.", "Configura tu espacio en 1 minuto.", "Configure seu espaço em 1 minuto.", "أعدّ مساحتك في دقيقة واحدة.", "1分钟完成设置。", "1 मिनट में अपना स्थान सेट करें।"],
  ["Nom de votre activité", "Your business name", "Nombre de tu negocio", "Nome do seu negócio", "اسم نشاطك", "您的业务名称", "आपके व्यवसाय का नाम"],
  ["Ex : Ma boutique", "E.g. My shop", "Ej.: Mi tienda", "Ex.: Minha loja", "مثال: متجري", "例如：我的小店", "उदा. मेरी दुकान"],
  ["Vous êtes", "You are", "Eres", "Você é", "أنت", "您是", "आप हैं"],
  ["Devise", "Currency", "Moneda", "Moeda", "العملة", "货币", "मुद्रा"],
  ["Créez votre code secret", "Create your secret code", "Crea tu código secreto", "Crie seu código secreto", "أنشئ رمزك السري", "创建您的密码", "अपना गुप्त कोड बनाएं"],
  ["Confirmez votre code", "Confirm your code", "Confirma tu código", "Confirme seu código", "أكّد رمزك", "确认您的密码", "अपने कोड की पुष्टि करें"],
  ["4 chiffres pour protéger vos comptes", "4 digits to protect your accounts", "4 dígitos para proteger tus cuentas", "4 dígitos para proteger suas contas", "4 أرقام لحماية حساباتك", "4位数字保护您的账目", "आपके खातों की सुरक्षा के लिए 4 अंक"],
  ["Les codes ne correspondent pas. Recommencez.", "The codes don't match. Try again.", "Los códigos no coinciden. Inténtalo de nuevo.", "Os códigos não coincidem. Tente novamente.", "الرمزان غير متطابقين. أعد المحاولة.", "两次密码不一致，请重试。", "कोड मेल नहीं खाते। फिर से कोशिश करें।"],
  ["Entrez votre code d'accès", "Enter your access code", "Introduce tu código de acceso", "Digite seu código de acesso", "أدخل رمز الدخول", "请输入访问密码", "अपना एक्सेस कोड दर्ज करें"],
  ["Trop d'essais. Réessayez dans {n} s.", "Too many attempts. Try again in {n} s.", "Demasiados intentos. Inténtalo de nuevo en {n} s.", "Muitas tentativas. Tente novamente em {n} s.", "محاولات كثيرة. أعد المحاولة بعد {n} ثانية.", "尝试次数过多，请{n}秒后重试。", "बहुत अधिक प्रयास। {n} सेकंड बाद फिर कोशिश करें।"],
  ["Code incorrect ({n}/5)", "Wrong code ({n}/5)", "Código incorrecto ({n}/5)", "Código incorreto ({n}/5)", "رمز خاطئ ({n}/5)", "密码错误（{n}/5）", "गलत कोड ({n}/5)"],
  ["Données protégées par code", "Data protected by code", "Datos protegidos por código", "Dados protegidos por código", "البيانات محمية برمز", "数据受密码保护", "डेटा कोड से सुरक्षित"],
  ["Choisissez ou ajoutez un client pour une vente à crédit.", "Choose or add a customer for a credit sale.", "Elige o añade un cliente para una venta a crédito.", "Escolha ou adicione um cliente para uma venda a prazo.", "اختر عميلًا أو أضفه للبيع بالآجل.", "赊账销售需选择或添加客户。", "उधार बिक्री के लिए ग्राहक चुनें या जोड़ें।"],
  ["Stock insuffisant ({n} disponible)", "Not enough stock ({n} available)", "Stock insuficiente ({n} disponible)", "Estoque insuficiente ({n} disponível)", "المخزون غير كافٍ (المتوفر {n})", "库存不足（可用 {n}）", "स्टॉक कम है ({n} उपलब्ध)"],
  ["Nouvelle vente", "New sale", "Nueva venta", "Nova venda", "عملية بيع جديدة", "新销售", "नई बिक्री"],
  ["Ajoutez d'abord un produit dans l'onglet Ventes.", "First add a product in the Sales tab.", "Primero añade un producto en la pestaña Ventas.", "Primeiro adicione um produto na aba Vendas.", "أضف منتجًا أولًا في تبويب المبيعات.", "请先在“销售”页添加产品。", "पहले बिक्री टैब में एक उत्पाद जोड़ें।"],
  ["Produit", "Product", "Producto", "Produto", "المنتج", "产品", "उत्पाद"],
  ["Quantité", "Quantity", "Cantidad", "Quantidade", "الكمية", "数量", "मात्रा"],
  ["Paiement", "Payment", "Pago", "Pagamento", "الدفع", "付款", "भुगतान"],
  ["Client (obligatoire à crédit)", "Customer (required for credit)", "Cliente (obligatorio a crédito)", "Cliente (obrigatório a prazo)", "العميل (إلزامي للآجل)", "客户（赊账必填）", "ग्राहक (उधार में अनिवार्य)"],
  ["Client (facultatif)", "Customer (optional)", "Cliente (opcional)", "Cliente (opcional)", "العميل (اختياري)", "客户（可选）", "ग्राहक (वैकल्पिक)"],
  ["Choisir un client…", "Choose a customer…", "Elegir un cliente…", "Escolher um cliente…", "اختر عميلًا…", "选择客户…", "ग्राहक चुनें…"],
  ["Sans nom", "No name", "Sin nombre", "Sem nome", "بدون اسم", "无名称", "बिना नाम"],
  ["+ Nouveau client", "+ New customer", "+ Nuevo cliente", "+ Novo cliente", "+ عميل جديد", "+ 新客户", "+ नया ग्राहक"],
  ["Nom du nouveau client", "New customer name", "Nombre del nuevo cliente", "Nome do novo cliente", "اسم العميل الجديد", "新客户姓名", "नए ग्राहक का नाम"],
  ["Total à crédit", "Total on credit", "Total a crédito", "Total a prazo", "الإجمالي بالآجل", "赊账总额", "उधार कुल"],
  ["Total", "Total", "Total", "Total", "الإجمالي", "总计", "कुल"],
  ["Valider la vente", "Confirm sale", "Confirmar venta", "Confirmar venda", "تأكيد البيع", "确认销售", "बिक्री पक्की करें"],
  ["Nouvelle entrée d'argent", "New money in", "Nueva entrada de dinero", "Nova entrada de dinheiro", "إيراد جديد", "新增收入", "नई आय"],
  ["Nouvelle sortie d'argent", "New money out", "Nueva salida de dinero", "Nova saída de dinheiro", "مصروف جديد", "新增支出", "नया खर्च"],
  ["Montant", "Amount", "Importe", "Valor", "المبلغ", "金额", "राशि"],
  ["Catégorie", "Category", "Categoría", "Categoria", "الفئة", "类别", "श्रेणी"],
  ["Détail (facultatif)", "Details (optional)", "Detalle (opcional)", "Detalhe (opcional)", "التفاصيل (اختياري)", "备注（可选）", "विवरण (वैकल्पिक)"],
  ["Mode", "Method", "Método", "Método", "الطريقة", "方式", "तरीका"],
  ["Enregistrer", "Save", "Guardar", "Salvar", "حفظ", "保存", "सहेजें"],
  ["unité", "unit", "unidad", "unidade", "وحدة", "件", "इकाई"],
  ["Modifier le produit", "Edit product", "Editar producto", "Editar produto", "تعديل المنتج", "编辑产品", "उत्पाद संपादित करें"],
  ["Nouveau produit", "New product", "Nuevo producto", "Novo produto", "منتج جديد", "新产品", "नया उत्पाद"],
  ["Nom", "Name", "Nombre", "Nome", "الاسم", "名称", "नाम"],
  ["Unité", "Unit", "Unidad", "Unidade", "الوحدة", "单位", "इकाई"],
  ["Prix", "Price", "Precio", "Preço", "السعر", "价格", "कीमत"],
  ["Quantité en stock", "Quantity in stock", "Cantidad en stock", "Quantidade em estoque", "الكمية في المخزون", "库存数量", "स्टॉक में मात्रा"],
  ["Téléphone", "Phone", "Teléfono", "Telefone", "الهاتف", "电话", "फ़ोन"],
  ["Ce qu'il vous fournit", "What they supply you", "Lo que te suministra", "O que ele fornece a você", "ما يورّده لك", "供应的商品", "वे आपको क्या आपूर्ति करते हैं"],
  ["Ajouter", "Add", "Añadir", "Adicionar", "إضافة", "添加", "जोड़ें"],
  ["Modifier le salarié", "Edit employee", "Editar empleado", "Editar funcionário", "تعديل الموظف", "编辑员工", "कर्मचारी संपादित करें"],
  ["Nouveau salarié", "New employee", "Nuevo empleado", "Novo funcionário", "موظف جديد", "新员工", "नया कर्मचारी"],
  ["Nom complet", "Full name", "Nombre completo", "Nome completo", "الاسم الكامل", "姓名", "पूरा नाम"],
  ["Poste", "Job title", "Puesto", "Cargo", "الوظيفة", "职位", "पद"],
  ["Salaire mensuel", "Monthly salary", "Salario mensual", "Salário mensal", "الراتب الشهري", "月薪", "मासिक वेतन"],
  ["Code d'accès à l'application (4 chiffres)", "App access code (4 digits)", "Código de acceso a la app (4 dígitos)", "Código de acesso ao app (4 dígitos)", "رمز الدخول إلى التطبيق (4 أرقام)", "应用访问密码（4位数字）", "ऐप एक्सेस कोड (4 अंक)"],
  ["Ce code est déjà utilisé, choisissez-en un autre.", "This code is already used, choose another.", "Este código ya está en uso, elige otro.", "Este código já está em uso, escolha outro.", "هذا الرمز مستخدم بالفعل، اختر رمزًا آخر.", "此密码已被使用，请换一个。", "यह कोड पहले से उपयोग में है, दूसरा चुनें।"],
  ["Le salarié accède seulement aux Ventes, à la Caisse et à l'Agenda.", "The employee can only access Sales, Cash and Agenda.", "El empleado solo accede a Ventas, Caja y Agenda.", "O funcionário acessa apenas Vendas, Caixa e Agenda.", "يصل الموظف إلى المبيعات والصندوق والأجندة فقط.", "员工只能使用销售、现金和日程。", "कर्मचारी केवल बिक्री, कैश और एजेंडा देख सकता है।"],
  ["Employé", "Employee", "Empleado", "Funcionário", "موظف", "员工", "कर्मचारी"],
  ["Nouvel événement", "New event", "Nuevo evento", "Novo evento", "حدث جديد", "新事件", "नई घटना"],
  ["Titre", "Title", "Título", "Título", "العنوان", "标题", "शीर्षक"],
  ["Date", "Date", "Fecha", "Data", "التاريخ", "日期", "तारीख"],
  ["Type", "Type", "Tipo", "Tipo", "النوع", "类型", "प्रकार"],
  ["Ajouter à l'agenda", "Add to agenda", "Añadir a la agenda", "Adicionar à agenda", "إضافة إلى الأجندة", "添加到日程", "एजेंडा में जोड़ें"],
  ["REÇU N°", "RECEIPT NO.", "RECIBO N.º", "RECIBO N.º", "إيصال رقم", "收据编号", "रसीद क्र."],
  ["Statut : à crédit (reste à régler)", "Status: on credit (balance due)", "Estado: a crédito (pendiente de pago)", "Status: a prazo (saldo a pagar)", "الحالة: بالآجل (المبلغ مستحق)", "状态：赊账（待付款）", "स्थिति: उधार (भुगतान शेष)"],
  ["Payé par :", "Paid by:", "Pagado con:", "Pago com:", "تم الدفع بواسطة:", "付款方式：", "भुगतान का तरीका:"],
  ["Client :", "Customer:", "Cliente:", "Cliente:", "العميل:", "客户：", "ग्राहक:"],
  ["Merci pour votre confiance !", "Thank you for your trust!", "¡Gracias por tu confianza!", "Obrigado pela confiança!", "شكرًا لثقتكم!", "感谢您的信任！", "आपके भरोसे के लिए धन्यवाद!"],
  ["Reçu de vente", "Sales receipt", "Recibo de venta", "Recibo de venda", "إيصال بيع", "销售收据", "बिक्री रसीद"],
  ["À crédit", "On credit", "A crédito", "A prazo", "بالآجل", "赊账", "उधार"],
  ["Payé ✓", "Paid ✓", "Pagado ✓", "Pago ✓", "مدفوع ✓", "已付 ✓", "भुगतान हुआ ✓"],
  ["Reste à régler par le client.", "Balance to be paid by the customer.", "Saldo pendiente del cliente.", "Saldo a ser pago pelo cliente.", "المبلغ المتبقي على العميل.", "余款由客户支付。", "शेष राशि ग्राहक को चुकानी है।"],
  ["Copié ✓", "Copied ✓", "Copiado ✓", "Copiado ✓", "تم النسخ ✓", "已复制 ✓", "कॉपी हो गया ✓"],
  ["Copier le reçu", "Copy receipt", "Copiar recibo", "Copiar recibo", "نسخ الإيصال", "复制收据", "रसीद कॉपी करें"],
  ["Exporter (CSV)", "Export (CSV)", "Exportar (CSV)", "Exportar (CSV)", "تصدير (CSV)", "导出（CSV）", "निर्यात (CSV)"],
  ["Ouvrez ce fichier avec Excel ou Google Sheets.", "Open this file with Excel or Google Sheets.", "Abre este archivo con Excel o Google Sheets.", "Abra este arquivo no Excel ou Google Sheets.", "افتح هذا الملف باستخدام Excel أو Google Sheets.", "请用 Excel 或 Google 表格打开此文件。", "इस फ़ाइल को Excel या Google Sheets में खोलें।"],
  ["Télécharger", "Download", "Descargar", "Baixar", "تنزيل", "下载", "डाउनलोड"],
  ["Copier", "Copy", "Copiar", "Copiar", "نسخ", "复制", "कॉपी करें"],
  ["Bonjour", "Good morning", "Buenos días", "Bom dia", "صباح الخير", "早上好", "नमस्ते"],
  ["Bon après-midi", "Good afternoon", "Buenas tardes", "Boa tarde", "مرحبًا", "下午好", "शुभ दोपहर"],
  ["Bonsoir", "Good evening", "Buenas noches", "Boa noite", "مساء الخير", "晚上好", "शुभ संध्या"],
  ["Ajoutez votre premier produit", "Add your first product", "Añade tu primer producto", "Adicione seu primeiro produto", "أضف أول منتج لك", "添加您的第一个产品", "अपना पहला उत्पाद जोड़ें"],
  ["Enregistrez une première vente", "Record a first sale", "Registra una primera venta", "Registre uma primeira venda", "سجّل أول عملية بيع", "记录第一笔销售", "पहली बिक्री दर्ज करें"],
  ["Notez une dépense", "Record an expense", "Anota un gasto", "Anote uma despesa", "سجّل مصروفًا", "记录一笔支出", "एक खर्च दर्ज करें"],
  ["Fixez un objectif de ventes", "Set a sales goal", "Fija un objetivo de ventas", "Defina uma meta de vendas", "حدّد هدف مبيعات", "设定销售目标", "बिक्री लक्ष्य तय करें"],
  ["Stock bas : {name} ({n} {u})", "Low stock: {name} ({n} {u})", "Stock bajo: {name} ({n} {u})", "Estoque baixo: {name} ({n} {u})", "مخزون منخفض: {name} ({n} {u})", "库存不足：{name}（{n} {u}）", "स्टॉक कम: {name} ({n} {u})"],
  ["{n} salaire(s) à payer : {amt}", "{n} salary payment(s) due: {amt}", "{n} salario(s) por pagar: {amt}", "{n} salário(s) a pagar: {amt}", "{n} راتب مستحق: {amt}", "{n} 份工资待付：{amt}", "{n} वेतन देय: {amt}"],
  ["Dettes fournisseurs : {amt}", "Supplier debts: {amt}", "Deudas con proveedores: {amt}", "Dívidas com fornecedores: {amt}", "ديون الموردين: {amt}", "供应商欠款：{amt}", "आपूर्तिकर्ताओं का बकाया: {amt}"],
  ["Clients à relancer : {amt} à encaisser", "Customers to follow up: {amt} to collect", "Clientes por recordar: {amt} por cobrar", "Clientes a cobrar: {amt} a receber", "عملاء للمتابعة: {amt} للتحصيل", "待催收客户：{amt}", "ग्राहकों को याद दिलाएं: {amt} वसूलना है"],
  ["Ventes du mois", "Sales this month", "Ventas del mes", "Vendas do mês", "مبيعات الشهر", "本月销售额", "इस माह की बिक्री"],
  ["Résultat du mois", "Profit this month", "Resultado del mes", "Resultado do mês", "نتيجة الشهر", "本月利润", "इस माह का लाभ"],
  ["Dettes fournisseurs", "Supplier debts", "Deudas con proveedores", "Dívidas com fornecedores", "ديون الموردين", "供应商欠款", "आपूर्तिकर्ता बकाया"],
  ["Clients à encaisser", "Customers owing you", "Clientes por cobrar", "Clientes a receber", "مستحقات العملاء", "客户欠款", "ग्राहकों से वसूली"],
  ["Essai gratuit : {n} jour(s) restant(s)", "Free trial: {n} day(s) left", "Prueba gratis: {n} día(s) restante(s)", "Teste grátis: {n} dia(s) restante(s)", "تجربة مجانية: متبقي {n} يوم", "免费试用：剩余 {n} 天", "मुफ़्त ट्रायल: {n} दिन शेष"],
  ["Solde de la caisse", "Cash balance", "Saldo de caja", "Saldo do caixa", "رصيد الصندوق", "现金余额", "कैश शेष"],
  ["Entrées du mois", "Money in this month", "Entradas del mes", "Entradas do mês", "إيرادات الشهر", "本月收入", "इस माह की आय"],
  ["Sorties du mois", "Money out this month", "Salidas del mes", "Saídas do mês", "مصروفات الشهر", "本月支出", "इस माह का खर्च"],
  ["Premiers pas", "Getting started", "Primeros pasos", "Primeiros passos", "البداية", "快速入门", "शुरुआत करें"],
  ["Vendre", "Sell", "Vender", "Vender", "بيع", "销售", "बेचें"],
  ["Entrée", "Money in", "Entrada", "Entrada", "إيراد", "收入", "आय"],
  ["Sortie", "Money out", "Salida", "Saída", "مصروف", "支出", "खर्च"],
  ["Rapports", "Reports", "Informes", "Relatórios", "التقارير", "报表", "रिपोर्ट"],
  ["Objectif de ventes du mois", "Monthly sales goal", "Objetivo de ventas del mes", "Meta de vendas do mês", "هدف مبيعات الشهر", "本月销售目标", "मासिक बिक्री लक्ष्य"],
  ["Entrées et sorties – 7 jours", "Money in and out – 7 days", "Entradas y salidas – 7 días", "Entradas e saídas – 7 dias", "الإيرادات والمصروفات – 7 أيام", "近7天收支", "आय और खर्च – 7 दिन"],
  ["Pas encore d'opérations. Vos graphiques apparaîtront ici.", "No transactions yet. Your charts will appear here.", "Aún no hay operaciones. Tus gráficos aparecerán aquí.", "Ainda não há operações. Seus gráficos aparecerão aqui.", "لا توجد عمليات بعد. ستظهر رسومك البيانية هنا.", "暂无记录，图表将显示在这里。", "अभी कोई लेन-देन नहीं। आपके चार्ट यहाँ दिखेंगे।"],
  ["Entrées", "Money in", "Entradas", "Entradas", "الإيرادات", "收入", "आय"],
  ["Sorties", "Money out", "Salidas", "Saídas", "المصروفات", "支出", "खर्च"],
  ["Où part l'argent ce mois-ci", "Where the money goes this month", "A dónde va el dinero este mes", "Para onde vai o dinheiro este mês", "أين يذهب المال هذا الشهر", "本月资金去向", "इस माह पैसा कहाँ जा रहा है"],
  ["Produits les plus vendus", "Best-selling products", "Productos más vendidos", "Produtos mais vendidos", "المنتجات الأكثر مبيعًا", "畅销产品", "सबसे ज़्यादा बिकने वाले उत्पाद"],
  ["À surveiller", "To watch", "A vigilar", "Para acompanhar", "يستحق الانتباه", "需要关注", "ध्यान दें"],
  ["Tout est en ordre ✅", "All good ✅", "Todo en orden ✅", "Tudo em ordem ✅", "كل شيء على ما يرام ✅", "一切正常 ✅", "सब ठीक है ✅"],
  ["Dernières opérations", "Latest transactions", "Últimas operaciones", "Últimas operações", "آخر العمليات", "最近记录", "हाल के लेन-देन"],
  ["Tout voir", "See all", "Ver todo", "Ver tudo", "عرض الكل", "查看全部", "सभी देखें"],
  ["Ventes", "Sales", "Ventas", "Vendas", "المبيعات", "销售", "बिक्री"],
  ["Produits, stock et ventes", "Products, stock and sales", "Productos, stock y ventas", "Produtos, estoque e vendas", "المنتجات والمخزون والمبيعات", "产品、库存和销售", "उत्पाद, स्टॉक और बिक्री"],
  ["Ventes d'aujourd'hui", "Today's sales", "Ventas de hoy", "Vendas de hoje", "مبيعات اليوم", "今日销售", "आज की बिक्री"],
  ["Mes produits", "My products", "Mis productos", "Meus produtos", "منتجاتي", "我的产品", "मेरे उत्पाद"],
  ["Catalogue", "Catalog", "Catálogo", "Catálogo", "الكتالوج", "商品目录", "कैटलॉग"],
  ["stock bas", "low stock", "stock bajo", "estoque baixo", "مخزون منخفض", "库存不足", "कम स्टॉक"],
  ["en stock", "in stock", "en stock", "em estoque", "في المخزون", "有库存", "स्टॉक में"],
  ["Ajoutez votre premier produit pour commencer à vendre.", "Add your first product to start selling.", "Añade tu primer producto para empezar a vender.", "Adicione seu primeiro produto para começar a vender.", "أضف أول منتج لك لتبدأ البيع.", "添加第一个产品，开始销售。", "बिक्री शुरू करने के लिए अपना पहला उत्पाद जोड़ें।"],
  ["Ajouter un produit", "Add a product", "Añadir un producto", "Adicionar um produto", "إضافة منتج", "添加产品", "उत्पाद जोड़ें"],
  ["Dernières ventes", "Latest sales", "Últimas ventas", "Últimas vendas", "آخر المبيعات", "最近销售", "हाल की बिक्री"],
  ["Caisse", "Cash", "Caja", "Caixa", "الصندوق", "现金", "कैश"],
  ["Toutes vos entrées et sorties", "All your money in and out", "Todas tus entradas y salidas", "Todas as suas entradas e saídas", "جميع إيراداتك ومصروفاتك", "您的全部收支", "आपकी सारी आय और खर्च"],
  ["Argent en caisse", "Cash on hand", "Dinero en caja", "Dinheiro em caixa", "النقد في الصندوق", "现金在手", "हाथ में नकद"],
  ["Tout", "All", "Todo", "Tudo", "الكل", "全部", "सभी"],
  ["Aucune opération pour le moment.", "No transactions yet.", "Aún no hay operaciones.", "Ainda não há operações.", "لا توجد عمليات حتى الآن.", "暂无记录。", "अभी कोई लेन-देन नहीं।"],
  ["Fournisseurs", "Suppliers", "Proveedores", "Fornecedores", "الموردون", "供应商", "आपूर्तिकर्ता"],
  ["Dettes totales : {amt}", "Total debts: {amt}", "Deudas totales: {amt}", "Dívidas totais: {amt}", "إجمالي الديون: {amt}", "欠款合计：{amt}", "कुल बकाया: {amt}"],
  ["Reste à payer", "Balance due", "Pendiente de pago", "Saldo a pagar", "المتبقي للدفع", "待付款", "भुगतान शेष"],
  ["+ Achat à crédit", "+ Credit purchase", "+ Compra a crédito", "+ Compra a prazo", "+ شراء بالآجل", "+ 赊购", "+ उधार खरीद"],
  ["Payer", "Pay", "Pagar", "Pagar", "دفع", "付款", "भुगतान करें"],
  ["Aucun fournisseur enregistré.", "No suppliers yet.", "Aún no hay proveedores.", "Nenhum fornecedor cadastrado.", "لا يوجد موردون بعد.", "暂无供应商。", "अभी कोई आपूर्तिकर्ता नहीं।"],
  ["Bonjour {name}, petit rappel : il vous reste {amt} à régler chez {biz}. Merci !", "Hello {name}, a friendly reminder: you still owe {amt} at {biz}. Thank you!", "Hola {name}, un recordatorio: te quedan {amt} por pagar en {biz}. ¡Gracias!", "Olá {name}, um lembrete: restam {amt} a pagar em {biz}. Obrigado!", "مرحبًا {name}، تذكير ودّي: لا يزال عليك {amt} لدى {biz}. شكرًا!", "您好 {name}，温馨提醒：您在 {biz} 还有 {amt} 待付。谢谢！", "नमस्ते {name}, एक याद दिलाना: {biz} में आपके {amt} बाकी हैं। धन्यवाद!"],
  ["Clients à crédit", "Credit customers", "Clientes a crédito", "Clientes a prazo", "عملاء الآجل", "赊账客户", "उधार ग्राहक"],
  ["À encaisser : {amt}", "To collect: {amt}", "Por cobrar: {amt}", "A receber: {amt}", "للتحصيل: {amt}", "待收款：{amt}", "वसूलना है: {amt}"],
  ["Sans numéro", "No number", "Sin número", "Sem número", "بدون رقم", "无号码", "नंबर नहीं"],
  ["pts", "pts", "pts", "pts", "نقطة", "积分", "अंक"],
  ["Il vous doit", "Owes you", "Te debe", "Deve a você", "مدين لك بـ", "欠您", "आपका बकाया"],
  ["Relancer", "Remind", "Recordar", "Lembrar", "تذكير", "催款", "याद दिलाएं"],
  ["Encaisser", "Collect", "Cobrar", "Receber", "تحصيل", "收款", "वसूल करें"],
  ["Aucun client. Ils sont ajoutés automatiquement quand vous indiquez un client lors d'une vente.", "No customers yet. They are added automatically when you enter a customer during a sale.", "Aún no hay clientes. Se añaden automáticamente cuando indicas un cliente en una venta.", "Nenhum cliente ainda. Eles são adicionados automaticamente quando você informa um cliente em uma venda.", "لا يوجد عملاء بعد. تتم إضافتهم تلقائيًا عند إدخال عميل أثناء البيع.", "暂无客户。销售时填写客户后会自动添加。", "अभी कोई ग्राहक नहीं। बिक्री में ग्राहक भरने पर वे अपने आप जुड़ जाते हैं।"],
  ["Salariés", "Employees", "Empleados", "Funcionários", "الموظفون", "员工", "कर्मचारी"],
  ["Salaires et codes d'accès", "Salaries and access codes", "Salarios y códigos de acceso", "Salários e códigos de acesso", "الرواتب ورموز الدخول", "工资与访问密码", "वेतन और एक्सेस कोड"],
  ["Masse salariale", "Total payroll", "Masa salarial", "Folha de pagamento", "إجمالي الرواتب", "工资总额", "कुल वेतन"],
  ["Reste à payer ce mois", "Left to pay this month", "Pendiente este mes", "Restante a pagar neste mês", "المتبقي هذا الشهر", "本月待付", "इस माह देय शेष"],
  ["Aucun salarié enregistré.", "No employees yet.", "Aún no hay empleados.", "Nenhum funcionário cadastrado.", "لا يوجد موظفون بعد.", "暂无员工。", "अभी कोई कर्मचारी नहीं।"],
  ["En retard", "Overdue", "Atrasado", "Atrasado", "متأخر", "已逾期", "देरी से"],
  ["Agenda", "Agenda", "Agenda", "Agenda", "الأجندة", "日程", "एजेंडा"],
  ["Livraisons, paiements, soins, récoltes", "Deliveries, payments, care, harvests", "Entregas, pagos, cuidados, cosechas", "Entregas, pagamentos, cuidados, colheitas", "التسليمات والدفعات والرعاية والحصاد", "送货、付款、护理、收成", "डिलीवरी, भुगतान, देखभाल, फसल"],
  ["Rien de prévu. Ajoutez votre prochaine tâche.", "Nothing planned. Add your next task.", "Nada previsto. Añade tu próxima tarea.", "Nada previsto. Adicione sua próxima tarefa.", "لا شيء مخطط. أضف مهمتك التالية.", "暂无安排，添加您的下一项任务。", "कुछ तय नहीं है। अगला काम जोड़ें।"],
  ["Terminés", "Done", "Terminados", "Concluídos", "المنجزة", "已完成", "पूर्ण"],
  ["Détail", "Details", "Detalle", "Detalhe", "التفاصيل", "备注", "विवरण"],
  ["Dépenses", "Expenses", "Gastos", "Despesas", "المصروفات", "支出", "खर्चे"],
  ["Argent encaissé", "Cash collected", "Dinero cobrado", "Dinheiro recebido", "النقد المحصّل", "已收现金", "प्राप्त नकद"],
  ["Résultats de votre activité", "Your business results", "Resultados de tu actividad", "Resultados do seu negócio", "نتائج نشاطك", "您的经营成果", "आपके व्यवसाय के नतीजे"],
  ["Marge", "Margin", "Margen", "Margem", "الهامش", "利润率", "मार्जिन"],
  ["Dépenses par catégorie", "Expenses by category", "Gastos por categoría", "Despesas por categoria", "المصروفات حسب الفئة", "按类别支出", "श्रेणी के अनुसार खर्च"],
  ["Aucune dépense ce mois-ci.", "No expenses this month.", "Ningún gasto este mes.", "Nenhuma despesa este mês.", "لا مصروفات هذا الشهر.", "本月无支出。", "इस माह कोई खर्च नहीं।"],
  ["Partager", "Share", "Compartir", "Compartilhar", "مشاركة", "分享", "शेयर करें"],
  ["Actif jusqu'au {date}", "Active until {date}", "Activo hasta el {date}", "Ativo até {date}", "نشط حتى {date}", "有效期至 {date}", "{date} तक सक्रिय"],
  ["Essai terminé. Abonnez-vous pour continuer.", "Trial ended. Subscribe to continue.", "Prueba terminada. Suscríbete para continuar.", "Teste encerrado. Assine para continuar.", "انتهت التجربة. اشترك للمتابعة.", "试用已结束，请订阅以继续使用。", "ट्रायल समाप्त। जारी रखने के लिए सदस्यता लें।"],
  ["Abonnement", "Subscription", "Suscripción", "Assinatura", "الاشتراك", "订阅", "सदस्यता"],
  ["Un paiement par an", "One payment per year", "Un pago al año", "Um pagamento por ano", "دفعة واحدة في السنة", "每年付款一次", "साल में एक भुगतान"],
  ["an", "year", "año", "ano", "سنة", "年", "वर्ष"],
  ["Renouveler", "Renew", "Renovar", "Renovar", "تجديد", "续订", "नवीनीकरण करें"],
  ["Moyen de paiement", "Payment method", "Método de pago", "Forma de pagamento", "طريقة الدفع", "付款方式", "भुगतान का तरीका"],
  ["PayPal n'est pas accepté.", "PayPal is not accepted.", "PayPal no se acepta.", "PayPal não é aceito.", "لا يُقبل PayPal.", "不支持 PayPal。", "PayPal स्वीकार नहीं है।"],
  ["Numéro de paiement", "Payment number", "Número de pago", "Número de pagamento", "رقم الدفع", "付款号码", "भुगतान नंबर"],
  ["Confirmez sur votre téléphone…", "Confirm on your phone…", "Confirma en tu teléfono…", "Confirme no seu telefone…", "أكّد على هاتفك…", "请在手机上确认…", "अपने फ़ोन पर पुष्टि करें…"],
  ["Mode démonstration : aucun argent n'est prélevé.", "Demo mode: no money is charged.", "Modo demostración: no se cobra dinero.", "Modo demonstração: nenhum valor é cobrado.", "وضع تجريبي: لا يتم خصم أي مبلغ.", "演示模式：不会扣款。", "डेमो मोड: कोई पैसा नहीं कटेगा।"],
  ["Historique", "History", "Historial", "Histórico", "السجل", "记录", "इतिहास"],
  ["Paramètres", "Settings", "Ajustes", "Configurações", "الإعدادات", "设置", "सेटिंग्स"],
  ["Modifiez votre application", "Customize your app", "Personaliza tu aplicación", "Personalize seu aplicativo", "خصّص تطبيقك", "自定义您的应用", "अपना ऐप अनुकूलित करें"],
  ["Langue", "Language", "Idioma", "Idioma", "اللغة", "语言", "भाषा"],
  ["Téléphone de l'activité (affiché sur les reçus)", "Business phone (shown on receipts)", "Teléfono del negocio (aparece en los recibos)", "Telefone do negócio (aparece nos recibos)", "هاتف النشاط (يظهر على الإيصالات)", "店铺电话（显示在收据上）", "व्यवसाय का फ़ोन (रसीद पर दिखेगा)"],
  ["Seuil de stock bas", "Low stock threshold", "Umbral de stock bajo", "Limite de estoque baixo", "حد المخزون المنخفض", "低库存阈值", "कम स्टॉक की सीमा"],
  ["Argent de départ en caisse", "Starting cash", "Dinero inicial en caja", "Dinheiro inicial no caixa", "النقد الابتدائي في الصندوق", "初始现金", "शुरुआती नकद"],
  ["Objectif de ventes mensuel", "Monthly sales goal", "Objetivo mensual de ventas", "Meta mensal de vendas", "هدف المبيعات الشهري", "每月销售目标", "मासिक बिक्री लक्ष्य"],
  ["Sécurité", "Security", "Seguridad", "Segurança", "الأمان", "安全", "सुरक्षा"],
  ["Changez votre code principal (laissez vide pour le garder).", "Change your main code (leave blank to keep it).", "Cambia tu código principal (déjalo vacío para conservarlo).", "Altere seu código principal (deixe em branco para mantê-lo).", "غيّر رمزك الرئيسي (اتركه فارغًا للإبقاء عليه).", "修改主密码（留空则保持不变）。", "अपना मुख्य कोड बदलें (रखने के लिए खाली छोड़ें)।"],
  ["Le code doit avoir 4 chiffres et ne pas être utilisé par un salarié.", "The code must be 4 digits and not used by an employee.", "El código debe tener 4 dígitos y no estar en uso por un empleado.", "O código deve ter 4 dígitos e não ser usado por um funcionário.", "يجب أن يتكون الرمز من 4 أرقام ولا يستخدمه موظف.", "密码须为4位数字，且不能与员工密码相同。", "कोड 4 अंकों का हो और किसी कर्मचारी का न हो।"],
  ["Enregistrer les modifications", "Save changes", "Guardar cambios", "Salvar alterações", "حفظ التغييرات", "保存修改", "बदलाव सहेजें"],
  ["Tout remettre à zéro", "Reset everything", "Restablecer todo", "Zerar tudo", "إعادة ضبط كل شيء", "全部清零", "सब कुछ शून्य करें"],
  ["Efface toutes les données de l'application. Action définitive.", "Erases all app data. This cannot be undone.", "Borra todos los datos de la aplicación. Acción definitiva.", "Apaga todos os dados do aplicativo. Ação definitiva.", "يمسح جميع بيانات التطبيق. لا يمكن التراجع.", "清除应用所有数据，此操作无法撤销。", "ऐप का सारा डेटा मिटा देता है। यह वापस नहीं होगा।"],
  ["Remettre à zéro", "Reset", "Restablecer", "Zerar", "إعادة ضبط", "清零", "शून्य करें"],
  ["Oui, tout effacer", "Yes, erase everything", "Sí, borrar todo", "Sim, apagar tudo", "نعم، امسح كل شيء", "是，全部清除", "हाँ, सब मिटाएं"],
  ["Annuler", "Cancel", "Cancelar", "Cancelar", "إلغاء", "取消", "रद्द करें"],
  ["Résultats et export", "Results and export", "Resultados y exportación", "Resultados e exportação", "النتائج والتصدير", "结果与导出", "नतीजे और निर्यात"],
  ["{amt} à encaisser", "{amt} to collect", "{amt} por cobrar", "{amt} a receber", "{amt} للتحصيل", "待收 {amt}", "{amt} वसूलना है"],
  ["{n} enregistré(s)", "{n} saved", "{n} registrado(s)", "{n} cadastrado(s)", "{n} مسجّل", "已登记 {n}", "{n} दर्ज"],
  ["{n} personne(s)", "{n} person(s)", "{n} persona(s)", "{n} pessoa(s)", "{n} شخص", "{n} 人", "{n} व्यक्ति"],
  ["À jour ✓", "Up to date ✓", "Al día ✓", "Em dia ✓", "محدَّث ✓", "已生效 ✓", "अद्यतन ✓"],
  ["Essai gratuit", "Free trial", "Prueba gratis", "Teste grátis", "تجربة مجانية", "免费试用", "मुफ़्त ट्रायल"],
  ["À régler", "To pay", "Por pagar", "A pagar", "مستحق الدفع", "待付款", "भुगतान बाकी"],
  ["Plus", "More", "Más", "Mais", "المزيد", "更多", "और"],
  ["Gérez toute votre activité", "Manage your whole business", "Gestiona todo tu negocio", "Gerencie todo o seu negócio", "أدِر نشاطك بالكامل", "管理您的全部业务", "अपना पूरा व्यवसाय संभालें"],
  ["Vente à crédit enregistrée ✅", "Credit sale recorded ✅", "Venta a crédito registrada ✅", "Venda a prazo registrada ✅", "تم تسجيل البيع بالآجل ✅", "赊账销售已记录 ✅", "उधार बिक्री दर्ज हुई ✅"],
  ["Vente enregistrée ✅", "Sale recorded ✅", "Venta registrada ✅", "Venda registrada ✅", "تم تسجيل البيع ✅", "销售已记录 ✅", "बिक्री दर्ज हुई ✅"],
  ["Produit enregistré ✅", "Product saved ✅", "Producto guardado ✅", "Produto salvo ✅", "تم حفظ المنتج ✅", "产品已保存 ✅", "उत्पाद सहेजा गया ✅"],
  ["Salarié enregistré ✅", "Employee saved ✅", "Empleado guardado ✅", "Funcionário salvo ✅", "تم حفظ الموظف ✅", "员工已保存 ✅", "कर्मचारी सहेजा गया ✅"],
  ["Salaire payé ✅", "Salary paid ✅", "Salario pagado ✅", "Salário pago ✅", "تم دفع الراتب ✅", "工资已发放 ✅", "वेतन चुकाया गया ✅"],
  ["Achat à crédit ajouté ✅", "Credit purchase added ✅", "Compra a crédito añadida ✅", "Compra a prazo adicionada ✅", "تمت إضافة الشراء بالآجل ✅", "赊购已添加 ✅", "उधार खरीद जोड़ी गई ✅"],
  ["Paiement enregistré ✅", "Payment recorded ✅", "Pago registrado ✅", "Pagamento registrado ✅", "تم تسجيل الدفع ✅", "付款已记录 ✅", "भुगतान दर्ज हुआ ✅"],
  ["Encaissement enregistré ✅", "Collection recorded ✅", "Cobro registrado ✅", "Recebimento registrado ✅", "تم تسجيل التحصيل ✅", "收款已记录 ✅", "वसूली दर्ज हुई ✅"],
  ["Modifications enregistrées ✅", "Changes saved ✅", "Cambios guardados ✅", "Alterações salvas ✅", "تم حفظ التغييرات ✅", "修改已保存 ✅", "बदलाव सहेजे गए ✅"],
  ["Abonnement payé ✅", "Subscription paid ✅", "Suscripción pagada ✅", "Assinatura paga ✅", "تم دفع الاشتراك ✅", "订阅已付款 ✅", "सदस्यता का भुगतान हुआ ✅"],
  ["Accueil", "Home", "Inicio", "Início", "الرئيسية", "首页", "होम"],
  ["Propriétaire", "Owner", "Propietario", "Proprietário", "المالك", "店主", "मालिक"],
  ["Salarié", "Employee", "Empleado", "Funcionário", "موظف", "员工", "कर्मचारी"],
  ["Verrouiller", "Lock", "Bloquear", "Bloquear", "قفل", "锁定", "लॉक करें"],
  ["Abonnement expiré", "Subscription expired", "Suscripción vencida", "Assinatura expirada", "انتهى الاشتراك", "订阅已到期", "सदस्यता समाप्त"],
  ["Demandez au propriétaire de renouveler l'abonnement.", "Ask the owner to renew the subscription.", "Pide al propietario que renueve la suscripción.", "Peça ao proprietário que renove a assinatura.", "اطلب من المالك تجديد الاشتراك.", "请让店主续订。", "मालिक से सदस्यता नवीनीकरण करने को कहें।"],
  ["Achat à crédit", "Credit purchase", "Compra a crédito", "Compra a prazo", "شراء بالآجل", "赊购", "उधार खरीद"],
  ["Ce montant s'ajoute à ce que vous devez au fournisseur.", "This amount is added to what you owe the supplier.", "Este importe se suma a lo que debes al proveedor.", "Este valor é somado ao que você deve ao fornecedor.", "يُضاف هذا المبلغ إلى ما تدين به للمورد.", "该金额将计入您欠供应商的款项。", "यह राशि आपके आपूर्तिकर्ता के बकाये में जुड़ेगी।"],
  ["Ajouter la dette", "Add the debt", "Añadir la deuda", "Adicionar a dívida", "إضافة الدين", "添加欠款", "बकाया जोड़ें"],
  ["Reste à payer : {amt}. Le paiement sort de la caisse.", "Balance due: {amt}. The payment comes out of the cash.", "Pendiente: {amt}. El pago sale de la caja.", "Saldo: {amt}. O pagamento sai do caixa.", "المتبقي: {amt}. يُخصم الدفع من الصندوق.", "待付：{amt}。付款将从现金中扣除。", "शेष: {amt}। भुगतान कैश से निकलेगा।"],
  ["Il vous doit {amt}. Le montant entre en caisse.", "They owe you {amt}. The amount goes into the cash.", "Te debe {amt}. El importe entra en caja.", "Deve {amt} a você. O valor entra no caixa.", "مدين لك بـ {amt}. يدخل المبلغ إلى الصندوق.", "欠您 {amt}。收款将计入现金。", "आपका {amt} बकाया है। राशि कैश में जुड़ेगी।"],
  ["Opération enregistrée ✅", "Transaction recorded ✅", "Operación registrada ✅", "Operação registrada ✅", "تم تسجيل العملية ✅", "记录已保存 ✅", "लेन-देन दर्ज हुआ ✅"],
  ["Nouveau fournisseur", "New supplier", "Nuevo proveedor", "Novo fornecedor", "مورد جديد", "新供应商", "नया आपूर्तिकर्ता"],
  ["Fournisseur ajouté ✅", "Supplier added ✅", "Proveedor añadido ✅", "Fornecedor adicionado ✅", "تمت إضافة المورد ✅", "供应商已添加 ✅", "आपूर्तिकर्ता जोड़ा गया ✅"],
  ["Nouveau client", "New customer", "Nuevo cliente", "Novo cliente", "عميل جديد", "新客户", "नया ग्राहक"],
  ["Client ajouté ✅", "Customer added ✅", "Cliente añadido ✅", "Cliente adicionado ✅", "تمت إضافة العميل ✅", "客户已添加 ✅", "ग्राहक जोड़ा गया ✅"],
  ["Ajouté à l'agenda ✅", "Added to agenda ✅", "Añadido a la agenda ✅", "Adicionado à agenda ✅", "تمت الإضافة إلى الأجندة ✅", "已添加到日程 ✅", "एजेंडा में जोड़ा गया ✅"],
  ["Agriculteur", "Farmer", "Agricultor", "Agricultor", "مزارع", "农户", "किसान"],
  ["Commerçant", "Merchant", "Comerciante", "Comerciante", "تاجر", "商家", "व्यापारी"],
  ["Éleveur", "Livestock breeder", "Ganadero", "Criador", "مربّي ماشية", "养殖户", "पशुपालक"],
  ["Autre activité", "Other activity", "Otra actividad", "Outra atividade", "نشاط آخر", "其他行业", "अन्य व्यवसाय"],
  ["Cacao", "Cocoa", "Cacao", "Cacau", "كاكاو", "可可", "कोको"],
  ["Plantain", "Plantain", "Plátano macho", "Banana-da-terra", "موز الطبخ", "大蕉", "केला (प्लांटेन)"],
  ["Manioc", "Cassava", "Yuca", "Mandioca", "كسافا", "木薯", "कसावा"],
  ["Maïs", "Maize", "Maíz", "Milho", "ذرة", "玉米", "मक्का"],
  ["Riz", "Rice", "Arroz", "Arroz", "أرز", "大米", "चावल"],
  ["Huile", "Oil", "Aceite", "Óleo", "زيت", "食用油", "तेल"],
  ["Sucre", "Sugar", "Azúcar", "Açúcar", "سكر", "糖", "चीनी"],
  ["Savon", "Soap", "Jabón", "Sabão", "صابون", "肥皂", "साबुन"],
  ["Poulet", "Chicken", "Pollo", "Frango", "دجاج", "鸡", "मुर्गा"],
  ["Œufs", "Eggs", "Huevos", "Ovos", "بيض", "鸡蛋", "अंडे"],
  ["Porc", "Pork", "Cerdo", "Porco", "لحم خنزير", "猪肉", "सूअर"],
  ["Poisson", "Fish", "Pescado", "Peixe", "سمك", "鱼", "मछली"],
  ["Espèces", "Cash", "Efectivo", "Dinheiro", "نقدًا", "现金", "नकद"],
  ["Autre", "Other", "Otro", "Outro", "أخرى", "其他", "अन्य"],
  ["Vente", "Sale", "Venta", "Venda", "بيع", "销售", "बिक्री"],
  ["Encaissement client", "Customer collection", "Cobro de cliente", "Recebimento de cliente", "تحصيل من عميل", "客户收款", "ग्राहक से वसूली"],
  ["Apport personnel", "Personal contribution", "Aporte personal", "Aporte pessoal", "مساهمة شخصية", "个人投入", "निजी निवेश"],
  ["Prêt reçu", "Loan received", "Préstamo recibido", "Empréstimo recebido", "قرض مستلم", "收到贷款", "प्राप्त ऋण"],
  ["Subvention", "Grant", "Subvención", "Subsídio", "منحة", "补助金", "अनुदान"],
  ["Autre entrée", "Other income", "Otra entrada", "Outra entrada", "إيراد آخر", "其他收入", "अन्य आय"],
  ["Achat fournisseur", "Supplier purchase", "Compra a proveedor", "Compra de fornecedor", "شراء من مورد", "供应商采购", "आपूर्तिकर्ता खरीद"],
  ["Salaire", "Salary", "Salario", "Salário", "راتب", "工资", "वेतन"],
  ["Transport", "Transport", "Transporte", "Transporte", "نقل", "运输", "परिवहन"],
  ["Intrants / Aliments", "Inputs / Feed", "Insumos / Alimento", "Insumos / Ração", "مستلزمات / أعلاف", "投入品/饲料", "इनपुट / चारा"],
  ["Énergie / Loyer", "Energy / Rent", "Energía / Alquiler", "Energia / Aluguel", "طاقة / إيجار", "能源/租金", "बिजली / किराया"],
  ["Impôts / Taxes", "Taxes / Fees", "Impuestos / Tasas", "Impostos / Taxas", "ضرائب / رسوم", "税费", "कर / शुल्क"],
  ["Autre sortie", "Other expense", "Otra salida", "Outra saída", "مصروف آخر", "其他支出", "अन्य खर्च"],
  ["Encaissement", "Collection", "Cobro", "Recebimento", "تحصيل", "收款", "वसूली"],
  ["Livraison", "Delivery", "Entrega", "Entrega", "توصيل", "送货", "डिलीवरी"],
  ["Travaux / Récolte", "Work / Harvest", "Trabajos / Cosecha", "Trabalhos / Colheita", "أعمال / حصاد", "农事/收成", "काम / फसल"],
  ["Santé / Soins", "Health / Care", "Salud / Cuidados", "Saúde / Cuidados", "صحة / رعاية", "健康/护理", "स्वास्थ्य / देखभाल"],
  ["Rendez-vous", "Appointment", "Cita", "Compromisso", "موعد", "约会", "मुलाक़ात"],
  ["Carte bancaire", "Bank card", "Tarjeta bancaria", "Cartão bancário", "بطاقة مصرفية", "银行卡", "बैंक कार्ड"],
  ["Bronze", "Bronze", "Bronce", "Bronze", "برونزي", "铜牌", "ब्रॉन्ज़"],
  ["Argent", "Silver", "Plata", "Prata", "فضي", "银牌", "सिल्वर"],
  ["Or", "Gold", "Oro", "Ouro", "ذهبي", "金牌", "गोल्ड"],
  ["Ventes, caisse et stock illimités", "Unlimited sales, cash and stock", "Ventas, caja y stock ilimitados", "Vendas, caixa e estoque ilimitados", "مبيعات وصندوق ومخزون بلا حدود", "销售、现金和库存不限量", "असीमित बिक्री, कैश और स्टॉक"],
  ["Clients à crédit et fidélité", "Credit customers and loyalty", "Clientes a crédito y fidelidad", "Clientes a prazo e fidelidade", "عملاء الآجل والولاء", "赊账客户与积分", "उधार ग्राहक और लॉयल्टी"],
  ["Salariés avec codes d'accès", "Employees with access codes", "Empleados con códigos de acceso", "Funcionários com códigos de acesso", "موظفون برموز دخول", "员工独立访问密码", "एक्सेस कोड वाले कर्मचारी"],
  ["Rapports et export CSV", "Reports and CSV export", "Informes y exportación CSV", "Relatórios e exportação CSV", "تقارير وتصدير CSV", "报表与 CSV 导出", "रिपोर्ट और CSV निर्यात"],
  ["10 langues", "10 languages", "10 idiomas", "10 idiomas", "10 لغات", "10种语言", "10 भाषाएँ", "10 Sprachen", "10言語", "10 dil"],
];
const DICT = {};
ROWS.forEach((r) => { DICT[r[0]] = r; });
let LI = 0, LOC = "fr-FR", RTL = false;
const setLang = (k) => {
  const i = Math.max(0, LANGS.findIndex((l) => l.k === k));
  LI = i; LOC = LANGS[i].loc; RTL = LANGS[i].k === "ar";
};
const t = (s, v) => {
  let out = (DICT[s] && DICT[s][LI]) || (DICT[s] && DICT[s][1]) || s;
  if (v) for (const k in v) out = out.split("{" + k + "}").join(v[k]);
  return out;
};

/* ───────────── Thème ───────────── */
const C = {
  green: "#0E7C5A", greenDark: "#08573F", gold: "#F2A93B", navy: "#14283C", bg: "#F2F7F4",
  red: "#E4572E", blue: "#2F80ED", violet: "#8E5BD9", ink: "#14283C", muted: "#6B7A89", line: "#E1E9E4",
};
const cardStyle = { background: "#fff", boxShadow: "0 1px 2px rgba(20,40,60,.05), 0 8px 20px rgba(14,124,90,.07)", textAlign: "start" };
const PIE = [C.green, C.gold, C.blue, C.red, C.violet, "#17A2B8", "#9AA7B2"];
const START = { textAlign: "start" };

/* ───────────── Helpers ───────────── */
const uid = () => Math.random().toString(36).slice(2, 9);
const fmt = (n) => Math.round(n || 0).toLocaleString(LOC);
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const today = () => ymd(new Date());
const num = (v) => Math.max(0, parseInt(String(v).replace(/\D/g, ""), 10) || 0);
const dstr = (s, o) => new Date(s + "T00:00:00").toLocaleDateString(LOC, o);
const daysBetween = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
const addYear = (s) => { const d = new Date(s + "T00:00:00"); d.setFullYear(d.getFullYear() + 1); return ymd(d); };
const relDay = (s) => {
  const diff = daysBetween(today(), s);
  if (diff === 0) return t("Aujourd'hui");
  if (diff === 1) return t("Demain");
  if (diff === -1) return t("Hier");
  return dstr(s, { weekday: "short", day: "numeric", month: "short" });
};
const subStatus = (sub) => {
  const td = today();
  if (sub.paidUntil && sub.paidUntil >= td) return { s: "active", left: daysBetween(td, sub.paidUntil) };
  const used = daysBetween(sub.start || td, td);
  if (used < TRIAL_DAYS) return { s: "trial", left: TRIAL_DAYS - used };
  return { s: "expired", left: 0 };
};
const txLabel = (x) => (x.ref ? `${t(x.ref.k)} – ${x.ref.name}` : x.label || t(x.cat));
const tier = (pts) => (pts >= 200 ? "Or" : pts >= 50 ? "Argent" : "Bronze");
const waLink = (text, phone) => {
  const digits = (phone || "").replace(/\D/g, "");
  const to = digits ? (digits.length <= 9 ? "237" + digits : digits) : "";
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
};

const KINDS = [
  { k: "agriculteur", l: "Agriculteur", e: "🌱", sug: ["Cacao", "Plantain", "Manioc", "Maïs"] },
  { k: "commercant", l: "Commerçant", e: "🏪", sug: ["Riz", "Huile", "Sucre", "Savon"] },
  { k: "eleveur", l: "Éleveur", e: "🐄", sug: ["Poulet", "Œufs", "Porc", "Poisson"] },
  { k: "autre", l: "Autre activité", e: "💼", sug: [] },
];
const CURRENCIES = ["FCFA", "EUR", "USD", "CNY", "MAD", "NGN", "GHS", "KES", "INR", "BRL"];
let METHODS = ["Espèces", "Orange Money", "MTN MoMo", "Wave", "Airtel Money", "Carte bancaire", "Virement bancaire", "Chèque", "Autre"];
let SALE_METHODS = [...METHODS, "À crédit"];
const setAccts_ = (a) => { METHODS = a.map((x) => x.name); SALE_METHODS = [...METHODS, "À crédit"]; };
const IN_CATS = ["Vente", "Encaissement client", "Apport personnel", "Prêt reçu", "Subvention", "Autre entrée"];
const OUT_CATS = ["Achat fournisseur", "Salaire", "Transport", "Intrants / Aliments", "Énergie / Loyer", "Impôts / Taxes", "Frais bancaires / mobile", "Autre sortie"];
const EV_TYPES = [
  { k: "livraison", l: "Livraison", e: "🚚" },
  { k: "paiement", l: "Paiement", e: "💰" },
  { k: "travail", l: "Travaux / Récolte", e: "🌾" },
  { k: "sante", l: "Santé / Soins", e: "💉" },
  { k: "rdv", l: "Rendez-vous", e: "🤝" },
];
const PAY_OPTIONS = [
  { k: "Orange Money", e: "🟠", mobile: true },
  { k: "MTN Mobile Money", e: "🟡", mobile: true },
  { k: "Express Union / Wave", e: "📲", mobile: true },
  { k: "Airtel Money", e: "🔴", mobile: true },
  { k: "Carte bancaire", e: "💳", mobile: false },
  { k: "Virement bancaire", e: "🏦", mobile: false },
  { k: "Chèque", e: "🧾", mobile: false },
];
const Back = (p) => (RTL ? <ChevronRight {...p} /> : <ChevronLeft {...p} />);
const Fwd = (p) => (RTL ? <ChevronLeft {...p} /> : <ChevronRight {...p} />);

/* ───────────── Petits composants ───────────── */
const Btn = ({ children, onClick, color = C.green, ghost, full, disabled, small }) => (
  <button type="button" onClick={onClick} disabled={disabled}
    className={`${full ? "w-full" : ""} ${small ? "px-3 py-2 text-sm" : "px-4 py-3"} rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-40`}
    style={ghost ? { background: color + "18", color } : { background: color, color: "#fff" }}>
    {children}
  </button>
);
const Chip = ({ on, children, onClick, color = C.green }) => (
  <button type="button" onClick={onClick} className="px-3 py-2 rounded-full text-sm font-medium border transition"
    style={on ? { background: color, color: "#fff", borderColor: color } : { background: "#fff", color: C.ink, borderColor: C.line }}>
    {children}
  </button>
);
const Field = ({ label, children }) => (
  <label className="block mb-3">
    <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{label}</span>
    {children}
  </label>
);
const inputCls = "w-full rounded-xl px-3 py-3 outline-none border focus:ring-2 focus:ring-emerald-400";
const inputStyle = { borderColor: C.line, background: "#FAFCFB", color: C.ink };

function Sheet({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: "rgba(20,40,60,.55)" }} onClick={onClose}>
      <div className="w-full max-w-md rounded-t-3xl p-5 pb-8 overflow-y-auto" style={{ background: "#fff", maxHeight: "92vh" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold" style={{ color: C.ink }}>{title}</h3>
          <button onClick={onClose} className="p-2 rounded-full" style={{ background: C.bg }}><X size={18} color={C.ink} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function PageHead({ title, sub, back, onBack, action }) {
  return (
    <div className="flex items-center justify-between px-4 pt-4 pb-2">
      <div className="flex items-center gap-2">
        {back && <button onClick={onBack} className="p-2 rounded-full" style={{ background: "#fff" }}><Back size={18} color={C.ink} /></button>}
        <div>
          <h2 className="text-xl font-extrabold" style={{ color: C.ink }}>{title}</h2>
          {sub && <p className="text-sm" style={{ color: C.muted }}>{sub}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

function LangPicker({ lang, onPick, dark }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {LANGS.map((l) => (
        <button key={l.k} type="button" onClick={() => onPick(l.k)} className="px-3 py-2 rounded-full text-sm font-semibold border transition"
          style={lang === l.k ? { background: C.gold, color: C.navy, borderColor: C.gold } : dark ? { background: "rgba(255,255,255,.1)", color: "#fff", borderColor: "rgba(255,255,255,.25)" } : { background: "#fff", color: C.ink, borderColor: C.line }}>
          {l.n}
        </button>
      ))}
    </div>
  );
}

function PinPad({ onComplete, disabled }) {
  const [v, setV] = useState("");
  useEffect(() => {
    if (v.length === 4) {
      const c = v;
      const tm = setTimeout(() => { onComplete(c); setV(""); }, 180);
      return () => clearTimeout(tm);
    }
  }, [v]);
  const press = (d) => { if (!disabled && v.length < 4) setV(v + d); };
  return (
    <div dir="ltr">
      <div className="flex justify-center gap-4 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="w-4 h-4 rounded-full transition" style={{ background: i < v.length ? C.gold : "rgba(255,255,255,.28)" }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <button key={d} onClick={() => press(d)} className="h-16 rounded-full text-2xl font-semibold text-white active:scale-90 transition" style={{ background: "rgba(255,255,255,.12)" }}>{d}</button>
        ))}
        <div />
        <button onClick={() => press("0")} className="h-16 rounded-full text-2xl font-semibold text-white active:scale-90 transition" style={{ background: "rgba(255,255,255,.12)" }}>0</button>
        <button onClick={() => setV(v.slice(0, -1))} className="h-16 rounded-full flex items-center justify-center text-white active:scale-90 transition"><Backspace size={24} /></button>
      </div>
    </div>
  );
}

const authBg = { background: `linear-gradient(160deg, ${C.navy} 0%, ${C.greenDark} 70%, ${C.green} 100%)` };
const Logo = () => (
  <div className="flex flex-col items-center mb-6">
    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3" style={{ background: C.gold, boxShadow: "0 10px 30px rgba(242,169,59,.45)" }}>
      <Wallet size={32} color={C.navy} />
    </div>
    <div className="text-3xl font-black tracking-wide text-white">KASSA</div>
  </div>
);

/* ───────────── Écrans d'accès ───────────── */
function Setup({ lang, onLang, onDone }) {
  const [step, setStep] = useState(0);
  const [biz, setBiz] = useState("");
  const [kind, setKind] = useState("commercant");
  const [cur, setCur] = useState("FCFA");
  const [first, setFirst] = useState("");
  const [err, setErr] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-8" style={authBg}>
      <div className="w-full max-w-md">
        <Logo />
        {step === 0 && (
          <div>
            <div className="flex items-center justify-center gap-2 text-white font-bold mb-1"><Globe size={18} /> Language · Langue · اللغة · 语言</div>
            <p className="text-center text-sm mb-5" style={{ color: "rgba(255,255,255,.7)" }}>{t("Choisissez votre langue")}</p>
            <LangPicker lang={lang} onPick={onLang} dark />
            <div className="mt-7"><Btn full color={C.gold} onClick={() => setStep(1)}><span style={{ color: C.navy }} className="flex items-center gap-2">{t("Continuer")} <Fwd size={18} /></span></Btn></div>
          </div>
        )}
        {step === 1 && (
          <div className="rounded-3xl p-5" style={{ background: "#fff" }}>
            <h2 className="text-xl font-extrabold mb-1" style={{ color: C.ink }}>{t("Bienvenue 👋")}</h2>
            <p className="text-sm mb-4" style={{ color: C.muted }}>{t("Configurez votre espace en 1 minute.")}</p>
            <Field label={t("Nom de votre activité")}>
              <input className={inputCls} style={inputStyle} value={biz} onChange={(e) => setBiz(e.target.value)} placeholder={t("Ex : Ma boutique")} />
            </Field>
            <span className="block text-sm font-medium mb-2" style={{ color: C.muted }}>{t("Vous êtes")}</span>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {KINDS.map((k) => (
                <button key={k.k} onClick={() => setKind(k.k)} className="rounded-2xl p-3 border-2 transition"
                  style={{ ...START, borderColor: kind === k.k ? C.green : C.line, background: kind === k.k ? C.green + "12" : "#fff" }}>
                  <div className="text-2xl">{k.e}</div>
                  <div className="font-semibold text-sm" style={{ color: C.ink }}>{t(k.l)}</div>
                </button>
              ))}
            </div>
            <span className="block text-sm font-medium mb-2" style={{ color: C.muted }}>{t("Devise")}</span>
            <div className="flex flex-wrap gap-2 mb-5">{CURRENCIES.map((c) => <Chip key={c} on={cur === c} onClick={() => setCur(c)}>{c}</Chip>)}</div>
            <Btn full disabled={biz.trim().length < 2} onClick={() => setStep(2)}>{t("Continuer")} <Fwd size={18} /></Btn>
          </div>
        )}
        {step > 1 && (
          <div>
            <h2 className="text-center text-white text-xl font-bold mb-1">{step === 2 ? t("Créez votre code secret") : t("Confirmez votre code")}</h2>
            <p className="text-center text-sm mb-6" style={{ color: "rgba(255,255,255,.7)" }}>{t("4 chiffres pour protéger vos comptes")}</p>
            <PinPad onComplete={(c) => {
              if (step === 2) { setFirst(c); setErr(""); setStep(3); }
              else if (c === first) onDone({ biz: biz.trim(), kind, cur, code: c });
              else { setErr(t("Les codes ne correspondent pas. Recommencez.")); setFirst(""); setStep(2); }
            }} />
            {err && <p className="text-center mt-5 text-sm font-semibold" style={{ color: C.gold }}>{err}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function LockScreen({ biz, lang, onLang, onCode, fails, blockedUntil }) {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((x) => x + 1), 500); return () => clearInterval(i); }, []);
  const left = Math.max(0, Math.ceil((blockedUntil - Date.now()) / 1000));
  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-8" style={authBg}>
      <div className="w-full max-w-md">
        <Logo />
        <h2 className="text-center text-white text-xl font-bold mb-1">{biz}</h2>
        <p className="text-center text-sm mb-6" style={{ color: "rgba(255,255,255,.7)" }}>{t("Entrez votre code d'accès")}</p>
        <PinPad onComplete={onCode} disabled={left > 0} />
        <div className="text-center mt-5 text-sm font-semibold h-5" style={{ color: C.gold }}>
          {left > 0 ? t("Trop d'essais. Réessayez dans {n} s.", { n: left }) : fails > 0 ? t("Code incorrect ({n}/5)", { n: fails }) : ""}
        </div>
        <div className="mt-6"><LangPicker lang={lang} onPick={onLang} dark /></div>
        <div className="flex items-center justify-center gap-2 mt-6 text-xs" style={{ color: "rgba(255,255,255,.6)" }}>
          <ShieldCheck size={14} /> {t("Données protégées par code")}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Formulaires (feuilles) ───────────── */
function SaleSheet({ products, clients, cur, onClose, onSubmit }) {
  const [pid, setPid] = useState(products[0]?.id || "");
  const [qty, setQty] = useState(1);
  const [method, setMethod] = useState("Espèces");
  const [clientId, setClientId] = useState("");
  const [newName, setNewName] = useState("");
  const [err, setErr] = useState("");
  const p = products.find((x) => x.id === pid);
  const total = p ? p.price * qty : 0;
  const credit = method === "À crédit";
  const submit = () => {
    const c = clients.find((x) => x.id === clientId);
    const name = clientId === "__new" ? newName.trim() : c?.name || "";
    if (credit && !name) return setErr(t("Choisissez ou ajoutez un client pour une vente à crédit."));
    if (qty > p.stock) return setErr(t("Stock insuffisant ({n} disponible)", { n: p.stock }));
    onSubmit({ pid, qty, method, client: name, clientId: c ? c.id : null });
  };
  return (
    <Sheet title={t("Nouvelle vente")} onClose={onClose}>
      {!products.length ? <p style={{ color: C.muted }}>{t("Ajoutez d'abord un produit dans l'onglet Ventes.")}</p> : (
        <>
          <Field label={t("Produit")}>
            <select className={inputCls} style={inputStyle} value={pid} onChange={(e) => { setPid(e.target.value); setQty(1); setErr(""); }}>
              {products.map((x) => <option key={x.id} value={x.id}>{x.name} — {fmt(x.price)} {cur} ({x.stock})</option>)}
            </select>
          </Field>
          <Field label={t("Quantité")}>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: C.bg }}><Minus size={18} /></button>
              <input className={inputCls + " text-center text-lg font-bold"} style={inputStyle} inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, num(e.target.value)))} />
              <button type="button" onClick={() => setQty(qty + 1)} className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: C.bg }}><Plus size={18} /></button>
            </div>
          </Field>
          <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{t("Paiement")}</span>
          <div className="flex flex-wrap gap-2 mb-3">{SALE_METHODS.map((m) => <Chip key={m} on={method === m} color={m === "À crédit" ? C.gold : C.green} onClick={() => { setMethod(m); setErr(""); }}>{t(m)}</Chip>)}</div>
          <Field label={credit ? t("Client (obligatoire à crédit)") : t("Client (facultatif)")}>
            <select className={inputCls} style={inputStyle} value={clientId} onChange={(e) => { setClientId(e.target.value); setErr(""); }}>
              <option value="">{credit ? t("Choisir un client…") : t("Sans nom")}</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              <option value="__new">{t("+ Nouveau client")}</option>
            </select>
          </Field>
          {clientId === "__new" && <Field label={t("Nom du nouveau client")}><input className={inputCls} style={inputStyle} value={newName} onChange={(e) => setNewName(e.target.value)} /></Field>}
          <div className="rounded-2xl p-4 mb-3 flex items-center justify-between" style={{ background: (credit ? C.gold : C.green) + "18" }}>
            <span className="font-medium" style={{ color: C.ink }}>{credit ? t("Total à crédit") : t("Total")}</span>
            <span className="text-2xl font-extrabold" style={{ color: credit ? "#B9710C" : C.green }}>{fmt(total)} {cur}</span>
          </div>
          {err && <p className="text-sm mb-2 font-semibold" style={{ color: C.red }}>{err}</p>}
          <Btn full onClick={submit}><Check size={18} /> {t("Valider la vente")}</Btn>
        </>
      )}
    </Sheet>
  );
}

function TxSheet({ type, cur, onClose, onSubmit }) {
  const cats = type === "in" ? IN_CATS : OUT_CATS;
  const [amount, setAmount] = useState("");
  const [label, setLabel] = useState("");
  const [cat, setCat] = useState(cats[0]);
  const [method, setMethod] = useState("Espèces");
  return (
    <Sheet title={type === "in" ? t("Nouvelle entrée d'argent") : t("Nouvelle sortie d'argent")} onClose={onClose}>
      <Field label={`${t("Montant")} (${cur})`}><input className={inputCls + " text-xl font-bold"} style={inputStyle} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field>
      <Field label={t("Catégorie")}>
        <select className={inputCls} style={inputStyle} value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c} value={c}>{t(c)}</option>)}</select>
      </Field>
      <Field label={t("Détail (facultatif)")}><input className={inputCls} style={inputStyle} value={label} onChange={(e) => setLabel(e.target.value)} /></Field>
      <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{t("Mode")}</span>
      <div className="flex flex-wrap gap-2 mb-4">{METHODS.map((m) => <Chip key={m} on={method === m} onClick={() => setMethod(m)}>{t(m)}</Chip>)}</div>
      <Btn full color={type === "in" ? C.green : C.red} disabled={!num(amount)} onClick={() => { onSubmit({ type, amount: num(amount), label: label.trim(), cat, method }); onClose(); }}>{t("Enregistrer")}</Btn>
    </Sheet>
  );
}

function ProductSheet({ item, kind, cur, onClose, onSave, onDelete }) {
  const [name, setName] = useState(item?.name || "");
  const [unit, setUnit] = useState(item?.unit || t("unité"));
  const [price, setPrice] = useState(item ? String(item.price) : "");
  const [stock, setStock] = useState(item ? String(item.stock) : "");
  const sug = (KINDS.find((k) => k.k === kind) || KINDS[3]).sug;
  return (
    <Sheet title={item ? t("Modifier le produit") : t("Nouveau produit")} onClose={onClose}>
      {!item && sug.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">{sug.map((s) => <Chip key={s} on={name === t(s)} color={C.gold} onClick={() => setName(t(s))}>{t(s)}</Chip>)}</div>
      )}
      <Field label={t("Nom")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={t("Unité")}><input className={inputCls} style={inputStyle} value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="kg, sac…" /></Field>
        <Field label={`${t("Prix")} (${cur})`}><input className={inputCls} style={inputStyle} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ""))} /></Field>
      </div>
      <Field label={t("Quantité en stock")}><input className={inputCls} style={inputStyle} inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value.replace(/\D/g, ""))} /></Field>
      <div className="flex gap-2 mt-2">
        {item && <Btn color={C.red} ghost onClick={() => { onDelete(item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={!name.trim() || !num(price)} onClick={() => { onSave({ ...(item || {}), id: item?.id || uid(), name: name.trim(), unit: unit.trim() || t("unité"), price: num(price), stock: num(stock) }); onClose(); }}>{t("Enregistrer")}</Btn>
      </div>
    </Sheet>
  );
}

function PartySheet({ title, askProduct, onClose, onSave }) {
  const [name, setName] = useState(""); const [phone, setPhone] = useState(""); const [product, setProduct] = useState("");
  return (
    <Sheet title={title} onClose={onClose}>
      <Field label={t("Nom")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label={t("Téléphone")}><input className={inputCls} style={inputStyle} inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="6 77 00 00 00" /></Field>
      {askProduct && <Field label={t("Ce qu'il vous fournit")}><input className={inputCls} style={inputStyle} value={product} onChange={(e) => setProduct(e.target.value)} /></Field>}
      <Btn full disabled={!name.trim()} onClick={() => { onSave({ id: uid(), name: name.trim(), phone: phone.trim(), product: product.trim(), debt: 0, points: 0 }); onClose(); }}>{t("Ajouter")}</Btn>
    </Sheet>
  );
}

function AmountSheet({ title, hint, cta, color, cur, onClose, onSubmit, label, init }) {
  const [a, setA] = useState(init ? String(init) : "");
  return (
    <Sheet title={title} onClose={onClose}>
      {hint && <p className="text-sm mb-3" style={{ color: C.muted }}>{hint}</p>}
      <Field label={label || `${t("Montant")} (${cur})`}><input className={inputCls + " text-xl font-bold"} style={inputStyle} inputMode="numeric" value={a} onChange={(e) => setA(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field>
      <Btn full color={color} disabled={!num(a)} onClick={() => { onSubmit(num(a)); onClose(); }}>{cta}</Btn>
    </Sheet>
  );
}

function EmployeeSheet({ item, cur, usedCodes, onClose, onSave, onDelete }) {
  const [name, setName] = useState(item?.name || ""); const [post, setPost] = useState(item?.post || "");
  const [salary, setSalary] = useState(item ? String(item.salary) : ""); const [code, setCode] = useState(item?.code || "");
  const [perms, setPerms] = useState(item?.perms || DEFAULT_EMP_PERMS);
  const grantable = [...TOP, ...MODS.filter((m) => !m.admin && !m.all)];
  const togglePerm = (k) => setPerms((a) => (a.includes(k) ? a.filter((x) => x !== k) : [...a, k]));
  const taken = usedCodes.filter((c) => c !== item?.code).includes(code);
  const ok = name.trim() && num(salary) && code.length === 4 && !taken;
  return (
    <Sheet title={item ? t("Modifier le salarié") : t("Nouveau salarié")} onClose={onClose}>
      <Field label={t("Nom complet")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label={t("Poste")}><input className={inputCls} style={inputStyle} value={post} onChange={(e) => setPost(e.target.value)} /></Field>
      <Field label={`${t("Salaire mensuel")} (${cur})`}><input className={inputCls} style={inputStyle} inputMode="numeric" value={salary} onChange={(e) => setSalary(e.target.value.replace(/\D/g, ""))} /></Field>
      <Field label={t("Code d'accès à l'application (4 chiffres)")}>
        <input dir="ltr" className={inputCls + " tracking-widest text-lg"} style={inputStyle} inputMode="numeric" maxLength={4} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="••••" />
      </Field>
      <p className="text-xs mb-3" style={{ color: taken ? C.red : C.muted }}>{taken ? t("Ce code est déjà utilisé, choisissez-en un autre.") : t("Cochez les modules que ce salarié peut utiliser.")}</p>
      <div className="flex flex-wrap gap-2 mb-4">{grantable.map((m) => <Chip key={m.k} on={perms.includes(m.k)} onClick={() => togglePerm(m.k)}>{t(m.l)}</Chip>)}</div>
      <div className="flex gap-2">
        {item && <Btn color={C.red} ghost onClick={() => { onDelete(item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={!ok} onClick={() => { onSave({ id: item?.id || uid(), name: name.trim(), post: post.trim() || t("Employé"), salary: num(salary), code, perms, paidMonth: item?.paidMonth || null }); onClose(); }}>{t("Enregistrer")}</Btn>
      </div>
    </Sheet>
  );
}

function EventSheet({ onClose, onSave }) {
  const [title, setTitle] = useState(""); const [date, setDate] = useState(today()); const [type, setType] = useState("rdv");
  return (
    <Sheet title={t("Nouvel événement")} onClose={onClose}>
      <Field label={t("Titre")}><input className={inputCls} style={inputStyle} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
      <Field label={t("Date")}><input type="date" className={inputCls} style={inputStyle} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
      <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{t("Type")}</span>
      <div className="flex flex-wrap gap-2 mb-4">{EV_TYPES.map((x) => <Chip key={x.k} on={type === x.k} onClick={() => setType(x.k)}>{x.e} {t(x.l)}</Chip>)}</div>
      <Btn full disabled={!title.trim() || !date} onClick={() => { onSave({ id: uid(), title: title.trim(), date, type, done: false }); onClose(); }}>{t("Ajouter à l'agenda")}</Btn>
    </Sheet>
  );
}

function ReceiptSheet({ sale, cfg, onClose }) {
  const [showText, setShowText] = useState(false);
  const [copied, setCopied] = useState(false);
  const credit = sale.method === "À crédit";
  const no = String(sale.no || 0).padStart(4, "0");
  const dateTxt = dstr(sale.date, { day: "numeric", month: "long", year: "numeric" });
  const lines = [
    `🧾 ${t("REÇU N°")} ${no}`, cfg.biz, ...(cfg.phone ? [`📞 ${cfg.phone}`] : []), dateTxt, "",
    `${sale.name} × ${sale.qty} ${sale.unit}`,
    `${t("Total")} : ${fmt(sale.total)} ${cfg.cur}`,
    credit ? t("Statut : à crédit (reste à régler)") : `${t("Payé par :")} ${t(sale.method)}`,
    ...(sale.client ? [`${t("Client :")} ${sale.client}`] : []),
    "", t("Merci pour votre confiance !"),
  ];
  const text = lines.join("\n");
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch (e) { setShowText(true); } };
  return (
    <Sheet title={t("Reçu de vente")} onClose={onClose}>
      <div className="rounded-2xl p-4 mb-4" style={{ border: `2px dashed ${C.line}`, background: "#FFFDF8" }}>
        <div className="flex justify-between items-start gap-2">
          <div><p className="font-extrabold text-lg" style={{ color: C.ink }}>{cfg.biz}</p><p className="text-xs" style={{ color: C.muted }}>{dateTxt}{cfg.phone ? ` · ${cfg.phone}` : ""}</p></div>
          <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: (credit ? C.gold : C.green) + "22", color: credit ? "#B9710C" : C.green }}>{credit ? t("À crédit") : t("Payé ✓")}</span>
        </div>
        <p className="text-xs mt-1" style={{ color: C.muted }}>{t("REÇU N°")} {no}{sale.client ? ` · ${sale.client}` : ""}</p>
        <div className="flex justify-between mt-4 text-sm gap-2" style={{ color: C.ink }}><span>{sale.name} × {sale.qty} {sale.unit}</span><b>{fmt(sale.total)} {cfg.cur}</b></div>
        <div className="flex justify-between mt-3 pt-3 border-t" style={{ borderColor: C.line }}><span className="font-bold" style={{ color: C.ink }}>{t("Total")}</span><span className="text-xl font-extrabold" style={{ color: C.green }}>{fmt(sale.total)} {cfg.cur}</span></div>
        <p className="text-xs mt-2" style={{ color: C.muted }}>{credit ? t("Reste à régler par le client.") : `${t("Payé par :")} ${t(sale.method)}`}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <a href={waLink(text, "")} target="_blank" rel="noreferrer" className="px-4 py-3 rounded-xl font-semibold text-center text-white" style={{ background: "#25A244" }}>WhatsApp</a>
        <Btn ghost onClick={copy}>{copied ? t("Copié ✓") : t("Copier le reçu")}</Btn>
      </div>
      {showText && <textarea readOnly className={inputCls + " mt-3 text-sm"} style={inputStyle} rows={8} value={text} onFocus={(e) => e.target.select()} />}
    </Sheet>
  );
}

function ExportSheet({ name, csv, onClose }) {
  const [copied, setCopied] = useState(false);
  const url = useMemo(() => { try { return URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" })); } catch (e) { return ""; } }, [csv]);
  const copy = async () => { try { await navigator.clipboard.writeText(csv); setCopied(true); } catch (e) { /* sélection manuelle */ } };
  return (
    <Sheet title={t("Exporter (CSV)")} onClose={onClose}>
      <p className="text-sm mb-3" style={{ color: C.muted }}>{t("Ouvrez ce fichier avec Excel ou Google Sheets.")}</p>
      <textarea readOnly dir="ltr" className={inputCls + " text-xs mb-3"} style={inputStyle} rows={8} value={csv} onFocus={(e) => e.target.select()} />
      <div className="grid grid-cols-2 gap-3">
        {url ? <a href={url} download={name} className="px-4 py-3 rounded-xl font-semibold text-center text-white flex items-center justify-center gap-2" style={{ background: C.green }}><Download size={18} /> {t("Télécharger")}</a> : <div />}
        <Btn ghost onClick={copy}>{copied ? t("Copié ✓") : t("Copier")}</Btn>
      </div>
    </Sheet>
  );
}

/* ───────────── Écrans ───────────── */
function TxRow({ x, cur }) {
  const inn = x.type === "in";
  return (
    <div className="flex items-center gap-3 py-2 border-b last:border-0" style={{ borderColor: C.line }}>
      <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: (inn ? C.green : C.red) + "18", color: inn ? C.green : C.red }}>
        {inn ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: C.ink }}>{txLabel(x)}</p>
        <p className="text-xs" style={{ color: C.muted }}>{relDay(x.date)} · {t(x.method)}</p>
      </div>
      <b className="text-sm" style={{ color: inn ? C.green : C.red }} dir="ltr">{inn ? "+" : "−"}{fmt(x.amount)} {cur}</b>
    </div>
  );
}

function Dashboard({ d, go, open }) {
  const { cfg, txs, sales, products, suppliers, employees, events, clients, sub } = d;
  const cur = cfg.cur; const mk = today().slice(0, 7);
  const st = subStatus(sub);
  const m = useMemo(() => {
    const monthTx = txs.filter((x) => x.date.slice(0, 7) === mk);
    const inM = monthTx.filter((x) => x.type === "in").reduce((s, x) => s + x.amount, 0);
    const outM = monthTx.filter((x) => x.type === "out").reduce((s, x) => s + x.amount, 0);
    const salesM = sales.filter((x) => x.date.slice(0, 7) === mk).reduce((s, x) => s + x.total, 0);
    const balance = totalBal(d.accts, cfg, txs, d.moves);
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const day = ymd(addDays(-i));
      week.push({
        d: dstr(day, { weekday: "short" }),
        in: txs.filter((x) => x.date === day && x.type === "in").reduce((s, x) => s + x.amount, 0),
        out: txs.filter((x) => x.date === day && x.type === "out").reduce((s, x) => s + x.amount, 0),
      });
    }
    const byCat = {};
    monthTx.filter((x) => x.type === "out").forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + x.amount; });
    const pie = Object.entries(byCat).map(([name, value]) => ({ name: t(name), value })).sort((a, b) => b.value - a.value);
    const byProd = {};
    sales.filter((x) => x.date.slice(0, 7) === mk).forEach((x) => { byProd[x.name] = (byProd[x.name] || 0) + x.total; });
    const top = Object.entries(byProd).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 4);
    return { inM, outM, salesM, balance, week, pie, top, hasWeek: week.some((w) => w.in || w.out) };
  }, [txs, sales, cfg.opening, d.accts, d.moves, mk, LI]);
  const debts = suppliers.reduce((s, x) => s + x.debt, 0);
  const owedC = clients.reduce((s, x) => s + x.debt, 0);
  const unpaid = employees.filter((e) => e.paidMonth !== mk);
  const unpaidSum = unpaid.reduce((s, e) => s + e.salary, 0);
  const net = m.salesM - m.outM;
  const pct = cfg.goal > 0 ? Math.min(100, Math.round((m.salesM / cfg.goal) * 100)) : 0;
  const hr = new Date().getHours();
  const hello = hr < 12 ? t("Bonjour") : hr < 18 ? t("Bon après-midi") : t("Bonsoir");

  const steps = [
    { done: products.length > 0, l: t("Ajoutez votre premier produit"), f: () => open({ k: "product" }) },
    { done: sales.length > 0, l: t("Enregistrez une première vente"), f: () => (products.length ? open({ k: "sale" }) : open({ k: "product" })) },
    { done: txs.some((x) => x.type === "out"), l: t("Notez une dépense"), f: () => open({ k: "tx", type: "out" }) },
    { done: cfg.goal > 0, l: t("Fixez un objectif de ventes"), f: () => go("parametres") },
  ];
  const doneN = steps.filter((s) => s.done).length;

  const alerts = [];
  products.filter((p) => p.stock <= cfg.lowStock).forEach((p) => alerts.push({ e: "📦", t: t("Stock bas : {name} ({n} {u})", { name: p.name, n: p.stock, u: p.unit }), to: "ventes" }));
  if (unpaid.length) alerts.push({ e: "👥", t: t("{n} salaire(s) à payer : {amt}", { n: unpaid.length, amt: `${fmt(unpaidSum)} ${cur}` }), to: "salaries" });
  if (debts > 0) alerts.push({ e: "🚚", t: t("Dettes fournisseurs : {amt}", { amt: `${fmt(debts)} ${cur}` }), to: "fournisseurs" });
  if (owedC > 0) alerts.push({ e: "🧾", t: t("Clients à relancer : {amt} à encaisser", { amt: `${fmt(owedC)} ${cur}` }), to: "clients" });
  events.filter((e) => !e.done && e.date <= ymd(addDays(1))).forEach((e) => alerts.push({ e: EV_TYPES.find((x) => x.k === e.type)?.e || "📅", t: `${e.title} – ${relDay(e.date)}`, to: "agenda" }));

  const kpis = [
    { l: t("Ventes du mois"), v: m.salesM, i: <TrendingUp size={18} />, c: C.green },
    { l: t("Résultat du mois"), v: net, i: net >= 0 ? <TrendingUp size={18} /> : <TrendingDown size={18} />, c: net >= 0 ? C.blue : C.red },
    { l: t("Dettes fournisseurs"), v: debts, i: <Truck size={18} />, c: C.gold },
    { l: t("Clients à encaisser"), v: owedC, i: <Users size={18} />, c: C.violet },
  ];

  return (
    <div className="px-4 pb-4">
      {st.s === "trial" && (
        <button onClick={() => go("abonnement")} className="w-full rounded-2xl p-3 mt-3 flex items-center gap-3" style={{ background: C.gold + "26", ...START }}>
          <span className="text-xl">🎁</span>
          <span className="flex-1 text-sm font-semibold" style={{ color: C.ink }}>{t("Essai gratuit : {n} jour(s) restant(s)", { n: st.left })}</span>
          <Fwd size={16} color={C.muted} />
        </button>
      )}
      <div className="rounded-3xl p-5 relative overflow-hidden mt-3" style={{ background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})` }}>
        <div className="absolute rounded-full" style={{ width: 160, height: 160, insetInlineEnd: -40, top: -50, background: "rgba(242,169,59,.28)" }} />
        <div className="absolute rounded-full" style={{ width: 90, height: 90, insetInlineEnd: 50, bottom: -40, background: "rgba(255,255,255,.1)" }} />
        <p className="text-sm relative" style={{ color: "rgba(255,255,255,.8)" }}>{hello}, {cfg.biz} 👋</p>
        <p className="text-sm mt-3 relative" style={{ color: "rgba(255,255,255,.7)" }}>{t("Solde de la caisse")}</p>
        <p className="text-4xl font-black text-white relative" dir="ltr">{fmt(m.balance)} <span className="text-lg font-bold" style={{ color: C.gold }}>{cur}</span></p>
        <div className="flex gap-3 mt-4 relative">
          <div className="flex-1 rounded-2xl px-3 py-2" style={{ background: "rgba(255,255,255,.15)" }}>
            <div className="flex items-center gap-1 text-xs text-white"><ArrowDownLeft size={14} /> {t("Entrées du mois")}</div>
            <div className="font-bold text-white">{fmt(m.inM)}</div>
          </div>
          <div className="flex-1 rounded-2xl px-3 py-2" style={{ background: "rgba(255,255,255,.15)" }}>
            <div className="flex items-center gap-1 text-xs text-white"><ArrowUpRight size={14} /> {t("Sorties du mois")}</div>
            <div className="font-bold text-white">{fmt(m.outM)}</div>
          </div>
        </div>
      </div>

      {doneN < steps.length && (
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <div className="flex items-center justify-between mb-2">
            <p className="font-bold" style={{ color: C.ink }}>{t("Premiers pas")}</p>
            <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: C.green + "18", color: C.green }}>{doneN}/{steps.length}</span>
          </div>
          {steps.map((s, i) => (
            <button key={i} onClick={s.f} disabled={s.done} className="w-full flex items-center gap-3 py-2" style={START}>
              <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0" style={{ borderColor: s.done ? C.green : C.line, background: s.done ? C.green : "#fff" }}>{s.done && <Check size={13} color="#fff" />}</span>
              <span className="flex-1 text-sm" style={{ color: s.done ? C.muted : C.ink, textDecoration: s.done ? "line-through" : "none" }}>{s.l}</span>
              {!s.done && <Fwd size={16} color={C.muted} />}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 mt-4">
        {[
          { l: t("Vendre"), i: <ShoppingCart size={20} />, c: C.green, f: () => open({ k: "sale" }) },
          { l: t("Entrée"), i: <ArrowDownLeft size={20} />, c: C.blue, f: () => open({ k: "tx", type: "in" }) },
          { l: t("Sortie"), i: <ArrowUpRight size={20} />, c: C.red, f: () => open({ k: "tx", type: "out" }) },
          { l: t("Rapports"), i: <BarChart3 size={20} />, c: C.violet, f: () => go("rapports") },
        ].map((a, i) => (
          <button key={i} onClick={a.f} className="flex flex-col items-center gap-1 py-3 rounded-2xl active:scale-95 transition" style={cardStyle}>
            <span className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: a.c + "18", color: a.c }}>{a.i}</span>
            <span className="text-xs font-semibold" style={{ color: C.ink }}>{a.l}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {kpis.map((k, i) => (
          <div key={i} className="rounded-2xl p-3" style={cardStyle}>
            <div className="flex items-center gap-2 text-xs font-medium" style={{ color: C.muted }}>
              <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: k.c + "18", color: k.c }}>{k.i}</span>{k.l}
            </div>
            <div className="text-lg font-extrabold mt-1" style={{ color: k.v < 0 ? C.red : C.ink }} dir="ltr">{fmt(k.v)} <span className="text-xs font-semibold" style={{ color: C.muted }}>{cur}</span></div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
        {cfg.goal > 0 ? (
          <>
            <div className="flex justify-between items-end mb-2">
              <div><p className="font-bold" style={{ color: C.ink }}>{t("Objectif de ventes du mois")}</p><p className="text-xs" style={{ color: C.muted }}>{fmt(m.salesM)} / {fmt(cfg.goal)} {cur}</p></div>
              <span className="text-2xl font-black" style={{ color: pct >= 100 ? C.green : C.gold }}>{pct}%</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: C.line }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${C.gold}, ${C.green})` }} />
            </div>
          </>
        ) : (
          <button onClick={() => go("parametres")} className="w-full flex items-center gap-3" style={START}>
            <span className="text-2xl">🎯</span><span className="flex-1 text-sm font-semibold" style={{ color: C.ink }}>{t("Fixez un objectif de ventes")}</span><Fwd size={16} color={C.muted} />
          </button>
        )}
      </div>

      <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
        <p className="font-bold mb-2" style={{ color: C.ink }}>{t("Entrées et sorties – 7 jours")}</p>
        {!m.hasWeek ? <p className="text-sm py-6 text-center" style={{ color: C.muted }}>{t("Pas encore d'opérations. Vos graphiques apparaîtront ici.")}</p> : (
          <>
            <div style={{ width: "100%", height: 190 }} dir="ltr">
              <ResponsiveContainer>
                <BarChart data={m.week} barGap={2}>
                  <CartesianGrid vertical={false} stroke={C.line} />
                  <XAxis dataKey="d" tick={{ fontSize: 11, fill: C.muted }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip formatter={(v) => `${fmt(v)} ${cur}`} />
                  <Bar dataKey="in" name={t("Entrées")} fill={C.green} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="out" name={t("Sorties")} fill={C.gold} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-4 justify-center text-xs mt-1" style={{ color: C.muted }}>
              <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-full" style={{ background: C.green }} />{t("Entrées")}</span>
              <span className="flex items-center gap-1"><span className="inline-block w-2 h-2 rounded-full" style={{ background: C.gold }} />{t("Sorties")}</span>
            </div>
          </>
        )}
      </div>

      {m.pie.length > 0 && (
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <p className="font-bold mb-2" style={{ color: C.ink }}>{t("Où part l'argent ce mois-ci")}</p>
          <div className="flex items-center gap-2">
            <div style={{ width: 140, height: 140 }} dir="ltr">
              <ResponsiveContainer>
                <PieChart><Pie data={m.pie} dataKey="value" nameKey="name" innerRadius={38} outerRadius={64} paddingAngle={3}>
                  {m.pie.map((_, i) => <Cell key={i} fill={PIE[i % PIE.length]} />)}
                </Pie></PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-1">
              {m.pie.slice(0, 5).map((p, i) => (
                <div key={i} className="flex items-center justify-between text-xs gap-2">
                  <span className="flex items-center gap-1" style={{ color: C.ink }}><span className="w-2 h-2 rounded-full shrink-0" style={{ background: PIE[i % PIE.length] }} />{p.name}</span>
                  <b style={{ color: C.ink }}>{fmt(p.value)}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {m.top.length > 0 && (
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <p className="font-bold mb-3" style={{ color: C.ink }}>{t("Produits les plus vendus")}</p>
          {m.top.map((p, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between text-sm"><span style={{ color: C.ink }}>{p.name}</span><b style={{ color: C.ink }}>{fmt(p.value)} {cur}</b></div>
              <div className="h-2 rounded-full mt-1" style={{ background: C.line }}><div className="h-full rounded-full" style={{ width: `${(p.value / m.top[0].value) * 100}%`, background: PIE[i] }} /></div>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
        <p className="font-bold mb-2 flex items-center gap-2" style={{ color: C.ink }}><Bell size={16} color={C.gold} /> {t("À surveiller")}</p>
        {alerts.length === 0 ? <p className="text-sm" style={{ color: C.muted }}>{t("Tout est en ordre ✅")}</p> : alerts.slice(0, 6).map((a, i) => (
          <button key={i} onClick={() => go(a.to)} className="w-full flex items-center gap-3 py-2 border-b last:border-0" style={{ borderColor: C.line, ...START }}>
            <span className="text-lg">{a.e}</span><span className="flex-1 text-sm" style={{ color: C.ink }}>{a.t}</span><Fwd size={16} color={C.muted} />
          </button>
        ))}
      </div>

      {txs.length > 0 && (
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <div className="flex justify-between items-center mb-1"><p className="font-bold" style={{ color: C.ink }}>{t("Dernières opérations")}</p><button className="text-sm font-semibold" style={{ color: C.green }} onClick={() => go("caisse")}>{t("Tout voir")}</button></div>
          {txs.slice(0, 5).map((x) => <TxRow key={x.id} x={x} cur={cur} />)}
        </div>
      )}
    </div>
  );
}

function Ventes({ d, open }) {
  const { cfg, products, sales } = d; const cur = cfg.cur;
  const todayTotal = sales.filter((s) => s.date === today()).reduce((s, x) => s + x.total, 0);
  const catalog = [`🛒 ${cfg.biz}`, ...products.filter((p) => p.stock > 0).map((p) => `• ${p.name} — ${fmt(p.price)} ${cur} / ${p.unit}`), ...(cfg.phone ? [`📞 ${cfg.phone}`] : [])].join("\n");
  return (
    <div>
      <PageHead title={t("Ventes")} sub={t("Produits, stock et ventes")} />
      <div className="px-4">
        <div className="rounded-3xl p-4 flex items-center justify-between gap-2" style={{ background: C.navy }}>
          <div><p className="text-sm" style={{ color: "rgba(255,255,255,.7)" }}>{t("Ventes d'aujourd'hui")}</p><p className="text-3xl font-black text-white" dir="ltr">{fmt(todayTotal)} <span className="text-base" style={{ color: C.gold }}>{cur}</span></p></div>
          <Btn color={C.gold} onClick={() => open({ k: "sale" })}><span style={{ color: C.navy }} className="flex items-center gap-1"><Plus size={18} /> {t("Vendre")}</span></Btn>
        </div>
        <div className="flex items-center justify-between mt-5 mb-2 gap-2">
          <p className="font-bold" style={{ color: C.ink }}>{t("Mes produits")}</p>
          <div className="flex gap-2">
            {products.length > 0 && <a href={waLink(catalog, "")} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm rounded-xl font-semibold flex items-center gap-1" style={{ background: "#25A24422", color: "#1B7F33" }}><Share2 size={15} /> {t("Catalogue")}</a>}
            <Btn small ghost onClick={() => open({ k: "product" })}><Plus size={16} /> {t("Produit")}</Btn>
          </div>
        </div>
        <div className="space-y-2">
          {products.map((p) => {
            const low = p.stock <= cfg.lowStock;
            return (
              <button key={p.id} onClick={() => open({ k: "product", item: p })} className="w-full rounded-2xl p-3 flex items-center gap-3" style={cardStyle}>
                <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.green + "15", color: C.green }}><Package size={20} /></span>
                <div className="flex-1"><p className="font-semibold" style={{ color: C.ink }}>{p.name}</p><p className="text-xs" style={{ color: C.muted }}>{fmt(p.price)} {cur} / {p.unit}</p></div>
                <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: (low ? C.red : C.green) + "18", color: low ? C.red : C.green }}>{p.stock} {low ? `· ${t("stock bas")}` : t("en stock")}</span>
              </button>
            );
          })}
          {!products.length && (
            <div className="rounded-2xl p-6 text-center" style={cardStyle}>
              <p className="text-3xl mb-2">📦</p>
              <p className="text-sm mb-3" style={{ color: C.muted }}>{t("Ajoutez votre premier produit pour commencer à vendre.")}</p>
              <Btn full onClick={() => open({ k: "product" })}><Plus size={18} /> {t("Ajouter un produit")}</Btn>
            </div>
          )}
        </div>
        {sales.length > 0 && (
          <>
            <p className="font-bold mt-5 mb-1" style={{ color: C.ink }}>{t("Dernières ventes")}</p>
            <div className="rounded-2xl px-4" style={cardStyle}>
              {sales.slice(0, 8).map((s) => (
                <button key={s.id} onClick={() => open({ k: "receipt", sale: s })} className="w-full flex items-center justify-between py-3 border-b last:border-0 gap-2" style={{ borderColor: C.line, ...START }}>
                  <div><p className="text-sm font-semibold" style={{ color: C.ink }}>{s.name} × {s.qty}</p><p className="text-xs" style={{ color: C.muted }}>{relDay(s.date)} · {t(s.method)}{s.client ? ` · ${s.client}` : ""}</p></div>
                  <b style={{ color: s.method === "À crédit" ? "#B9710C" : C.green }}>{fmt(s.total)} {cur}</b>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Caisse({ d, open }) {
  const { cfg, txs } = d; const cur = cfg.cur;
  const [f, setF] = useState("all");
  const balance = totalBal(d.accts, cfg, txs, d.moves);
  const list = txs.filter((x) => f === "all" || x.type === f);
  const dayIn = txs.filter((x) => x.date === today() && x.type === "in").reduce((s, x) => s + x.amount, 0);
  const dayOut = txs.filter((x) => x.date === today() && x.type === "out").reduce((s, x) => s + x.amount, 0);
  return (
    <div>
      <PageHead title={t("Caisse")} sub={t("Toutes vos entrées et sorties")} />
      <div className="px-4">
        <div className="rounded-3xl p-5" style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.greenDark})` }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,.7)" }}>{t("Argent en caisse")}</p>
          <p className="text-4xl font-black text-white" dir="ltr">{fmt(balance)} <span className="text-lg" style={{ color: C.gold }}>{cur}</span></p>
          <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,.75)" }}>{t("Aujourd'hui")} : +{fmt(dayIn)} / −{fmt(dayOut)}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Btn color={C.green} onClick={() => open({ k: "tx", type: "in" })}><ArrowDownLeft size={18} /> {t("Entrée")}</Btn>
          <Btn color={C.red} onClick={() => open({ k: "tx", type: "out" })}><ArrowUpRight size={18} /> {t("Sortie")}</Btn>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {MOVE_KINDS.map((m) => <Btn key={m.k} small ghost color={m.c} onClick={() => open({ k: "move", kind: m.k })}>{t(m.l)}</Btn>)}
        </div>
        <div className="flex gap-2 mt-4 mb-2">
          <Chip on={f === "all"} onClick={() => setF("all")}>{t("Tout")}</Chip>
          <Chip on={f === "in"} onClick={() => setF("in")}>{t("Entrées")}</Chip>
          <Chip on={f === "out"} color={C.red} onClick={() => setF("out")}>{t("Sorties")}</Chip>
        </div>
        <div className="rounded-2xl px-4" style={cardStyle}>
          {list.slice(0, 40).map((x) => <TxRow key={x.id} x={x} cur={cur} />)}
          {!list.length && <p className="text-sm py-6 text-center" style={{ color: C.muted }}>{t("Aucune opération pour le moment.")}</p>}
        </div>
      </div>
    </div>
  );
}

function Fournisseurs({ d, open, back, onDebt, onPay, onDel }) {
  const { cfg, suppliers } = d; const cur = cfg.cur;
  const total = suppliers.reduce((s, x) => s + x.debt, 0);
  return (
    <div>
      <PageHead title={t("Fournisseurs")} sub={t("Dettes totales : {amt}", { amt: `${fmt(total)} ${cur}` })} back onBack={back} action={<Btn small onClick={() => open({ k: "supplier" })}><Plus size={16} /> {t("Ajouter")}</Btn>} />
      <div className="px-4 space-y-3">
        {suppliers.map((s) => (
          <div key={s.id} className="rounded-2xl p-4" style={cardStyle}>
            <div className="flex items-start justify-between">
              <div><p className="font-bold" style={{ color: C.ink }}>{s.name}</p><p className="text-xs" style={{ color: C.muted }}>{s.product || "—"}{s.phone ? ` · ${s.phone}` : ""}</p></div>
              <button onClick={() => onDel(s.id)} className="p-1"><Trash2 size={16} color={C.muted} /></button>
            </div>
            <div className="flex items-center justify-between mt-3 gap-2">
              <div><p className="text-xs" style={{ color: C.muted }}>{t("Reste à payer")}</p><p className="text-xl font-extrabold" style={{ color: s.debt > 0 ? C.red : C.green }}>{fmt(s.debt)} {cur}</p></div>
              <div className="flex gap-2">
                <Btn small ghost color={C.blue} onClick={() => onDebt(s)}>{t("+ Achat à crédit")}</Btn>
                <Btn small disabled={s.debt === 0} onClick={() => onPay(s)}>{t("Payer")}</Btn>
              </div>
            </div>
          </div>
        ))}
        {!suppliers.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucun fournisseur enregistré.")}</p>}
      </div>
    </div>
  );
}

function Clients({ d, open, back, onPay, onDel }) {
  const { cfg, clients } = d; const cur = cfg.cur;
  const total = clients.reduce((s, x) => s + x.debt, 0);
  const remind = (c) => waLink(t("Bonjour {name}, petit rappel : il vous reste {amt} à régler chez {biz}. Merci !", { name: c.name, amt: `${fmt(c.debt)} ${cur}`, biz: cfg.biz }), c.phone);
  return (
    <div>
      <PageHead title={t("Clients à crédit")} sub={t("À encaisser : {amt}", { amt: `${fmt(total)} ${cur}` })} back onBack={back} action={<Btn small onClick={() => open({ k: "client" })}><Plus size={16} /> {t("Ajouter")}</Btn>} />
      <div className="px-4 space-y-3">
        {clients.map((c) => {
          const tr = tier(c.points || 0);
          return (
            <div key={c.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold" style={{ color: C.ink }}>{c.name}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{c.phone || t("Sans numéro")}</p>
                  <p className="text-xs font-semibold mt-1 flex items-center gap-1" style={{ color: "#B9710C" }}><Gift size={13} /> {c.points || 0} {t("pts")} · {t(tr)}</p>
                </div>
                <button onClick={() => onDel(c.id)} className="p-1"><Trash2 size={16} color={C.muted} /></button>
              </div>
              <div className="flex items-center justify-between mt-3 gap-2">
                <div><p className="text-xs" style={{ color: C.muted }}>{t("Il vous doit")}</p><p className="text-xl font-extrabold" style={{ color: c.debt > 0 ? C.red : C.green }}>{fmt(c.debt)} {cur}</p></div>
                <div className="flex gap-2 items-center">
                  {c.debt > 0 && c.phone && <a href={remind(c)} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm rounded-xl font-semibold" style={{ background: "#25A24422", color: "#1B7F33" }}>{t("Relancer")}</a>}
                  <Btn small disabled={c.debt === 0} onClick={() => onPay(c)}>{t("Encaisser")}</Btn>
                </div>
              </div>
            </div>
          );
        })}
        {!clients.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucun client. Ils sont ajoutés automatiquement quand vous indiquez un client lors d'une vente.")}</p>}
      </div>
    </div>
  );
}

function Salaries({ d, open, back, onPay }) {
  const { cfg, employees } = d; const cur = cfg.cur; const mk = today().slice(0, 7);
  const mass = employees.reduce((s, e) => s + e.salary, 0);
  const due = employees.filter((e) => e.paidMonth !== mk).reduce((s, e) => s + e.salary, 0);
  return (
    <div>
      <PageHead title={t("Salariés")} sub={t("Salaires et codes d'accès")} back onBack={back} action={<Btn small onClick={() => open({ k: "employee" })}><Plus size={16} /> {t("Ajouter")}</Btn>} />
      <div className="px-4">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="rounded-2xl p-3" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Masse salariale")}</p><p className="font-extrabold text-lg" style={{ color: C.ink }}>{fmt(mass)} {cur}</p></div>
          <div className="rounded-2xl p-3" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Reste à payer ce mois")}</p><p className="font-extrabold text-lg" style={{ color: due ? C.gold : C.green }}>{fmt(due)} {cur}</p></div>
        </div>
        <div className="space-y-3">
          {employees.map((e) => {
            const paid = e.paidMonth === mk;
            return (
              <div key={e.id} className="rounded-2xl p-4" style={cardStyle}>
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-white shrink-0" style={{ background: C.green }}>{e.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</span>
                  <button className="flex-1" style={START} onClick={() => open({ k: "employee", item: e })}>
                    <p className="font-bold" style={{ color: C.ink }}>{e.name}</p>
                    <p className="text-xs" style={{ color: C.muted }}>{e.post} · •••• · {fmt(e.salary)} {cur}</p>
                  </button>
                  {paid ? <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: C.green + "18", color: C.green }}>{t("Payé ✓")}</span> : <Btn small onClick={() => onPay(e)}>{t("Payer")}</Btn>}
                </div>
              </div>
            );
          })}
          {!employees.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucun salarié enregistré.")}</p>}
        </div>
      </div>
    </div>
  );
}

function Agenda({ d, open, onToggle, onDel }) {
  const { events } = d;
  const pending = events.filter((e) => !e.done).sort((a, b) => a.date.localeCompare(b.date));
  const done = events.filter((e) => e.done);
  const Row = ({ e }) => {
    const ty = EV_TYPES.find((x) => x.k === e.type);
    const late = !e.done && e.date < today();
    return (
      <div className="rounded-2xl p-3 flex items-center gap-3" style={{ ...cardStyle, opacity: e.done ? 0.55 : 1 }}>
        <button onClick={() => onToggle(e.id)} className="w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0" style={{ borderColor: e.done ? C.green : C.line, background: e.done ? C.green : "#fff" }}>{e.done && <Check size={14} color="#fff" />}</button>
        <span className="text-xl">{ty?.e}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate" style={{ color: C.ink, textDecoration: e.done ? "line-through" : "none" }}>{e.title}</p>
          <p className="text-xs font-medium" style={{ color: late ? C.red : C.muted }}>{late ? `${t("En retard")} · ` : ""}{relDay(e.date)}</p>
        </div>
        <button onClick={() => onDel(e.id)} className="p-1"><Trash2 size={16} color={C.muted} /></button>
      </div>
    );
  };
  return (
    <div>
      <PageHead title={t("Agenda")} sub={t("Livraisons, paiements, soins, récoltes")} action={<Btn small onClick={() => open({ k: "event" })}><Plus size={16} /> {t("Ajouter")}</Btn>} />
      <div className="px-4 space-y-2">
        {pending.map((e) => <Row key={e.id} e={e} />)}
        {!pending.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Rien de prévu. Ajoutez votre prochaine tâche.")}</p>}
        {done.length > 0 && <p className="font-bold pt-3" style={{ color: C.muted }}>{t("Terminés")}</p>}
        {done.map((e) => <Row key={e.id} e={e} />)}
      </div>
    </div>
  );
}

function Rapports({ d, back, open }) {
  const { cfg, txs, sales } = d; const cur = cfg.cur;
  const [off, setOff] = useState(0);
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + off);
  const mk = `${base.getFullYear()}-${pad(base.getMonth() + 1)}`;
  const label = base.toLocaleDateString(LOC, { month: "long", year: "numeric" });
  const mt = txs.filter((x) => x.date.slice(0, 7) === mk);
  const ms = sales.filter((x) => x.date.slice(0, 7) === mk);
  const sold = ms.reduce((s, x) => s + x.total, 0);
  const cashIn = mt.filter((x) => x.type === "in").reduce((s, x) => s + x.amount, 0);
  const out = mt.filter((x) => x.type === "out").reduce((s, x) => s + x.amount, 0);
  const result = sold - out;
  const margin = sold > 0 ? Math.round((result / sold) * 100) : 0;
  const byCat = {};
  mt.filter((x) => x.type === "out").forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + x.amount; });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [[t("Date"), t("Type"), t("Catégorie"), t("Détail"), t("Montant"), t("Mode")].map(q).join(",")]
    .concat([...mt].sort((a, b) => a.date.localeCompare(b.date)).map((x) => [x.date, x.type === "in" ? t("Entrée") : t("Sortie"), t(x.cat), txLabel(x), x.amount, t(x.method)].map(q).join(","))).join("\n");
  const summary = [`📊 ${cfg.biz} – ${label}`, `${t("Ventes du mois")} : ${fmt(sold)} ${cur}`, `${t("Dépenses")} : ${fmt(out)} ${cur}`, `${t("Résultat du mois")} : ${fmt(result)} ${cur}`].join("\n");
  const rows = [
    { l: t("Ventes du mois"), v: sold, c: C.green },
    { l: t("Dépenses"), v: out, c: C.red },
    { l: t("Résultat du mois"), v: result, c: result >= 0 ? C.blue : C.red },
    { l: t("Argent encaissé"), v: cashIn, c: C.gold },
  ];
  return (
    <div>
      <PageHead title={t("Rapports")} sub={t("Résultats de votre activité")} back onBack={back} />
      <div className="px-4">
        <div className="flex items-center justify-between rounded-2xl px-2 py-2 mb-3" style={cardStyle}>
          <button onClick={() => setOff(off - 1)} className="p-2"><Back size={20} color={C.ink} /></button>
          <span className="font-bold capitalize" style={{ color: C.ink }}>{label}</span>
          <button onClick={() => setOff(Math.min(0, off + 1))} className="p-2" style={{ opacity: off === 0 ? 0.25 : 1 }}><Fwd size={20} color={C.ink} /></button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {rows.map((r, i) => (
            <div key={i} className="rounded-2xl p-3" style={cardStyle}>
              <p className="text-xs" style={{ color: C.muted }}>{r.l}</p>
              <p className="text-lg font-extrabold" style={{ color: r.v < 0 ? C.red : r.c }} dir="ltr">{fmt(r.v)} <span className="text-xs">{cur}</span></p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl p-4 mt-3" style={cardStyle}>
          <div className="flex justify-between"><span style={{ color: C.muted }}>{t("Marge")}</span><b style={{ color: margin >= 0 ? C.green : C.red }}>{margin}%</b></div>
        </div>
        <div className="rounded-2xl p-4 mt-3" style={cardStyle}>
          <p className="font-bold mb-2" style={{ color: C.ink }}>{t("Dépenses par catégorie")}</p>
          {cats.length === 0 && <p className="text-sm" style={{ color: C.muted }}>{t("Aucune dépense ce mois-ci.")}</p>}
          {cats.map(([c, v], i) => (
            <div key={c} className="mb-2">
              <div className="flex justify-between text-sm"><span style={{ color: C.ink }}>{t(c)}</span><b style={{ color: C.ink }}>{fmt(v)} {cur}</b></div>
              <div className="h-2 rounded-full mt-1" style={{ background: C.line }}><div className="h-full rounded-full" style={{ width: `${(v / cats[0][1]) * 100}%`, background: PIE[i % PIE.length] }} /></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <Btn ghost onClick={() => open({ k: "export", name: `kassa-${mk}.csv`, csv })}><Download size={18} /> {t("Exporter (CSV)")}</Btn>
          <a href={waLink(summary, "")} target="_blank" rel="noreferrer" className="px-4 py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2" style={{ background: "#25A24422", color: "#1B7F33" }}><Share2 size={18} /> {t("Partager")}</a>
        </div>
      </div>
    </div>
  );
}

function SettingsView({ d, lang, onLang, back, onSave, onReset, usedCodes }) {
  const { cfg } = d;
  const [f, setF] = useState({ biz: cfg.biz, kind: cfg.kind, cur: cfg.cur, phone: cfg.phone || "", opening: String(cfg.opening), goal: String(cfg.goal), lowStock: String(cfg.lowStock), addr: cfg.addr || "", niu: cfg.niu || "", rccm: cfg.rccm || "", footer: cfg.footer || "" });
  const [code, setCode] = useState("");
  const [sure, setSure] = useState(false);
  const codeBad = code.length > 0 && (code.length !== 4 || usedCodes.includes(code));
  const up = (k, v) => setF({ ...f, [k]: v });
  return (
    <div>
      <PageHead title={t("Paramètres")} sub={t("Modifiez votre application")} back onBack={back} />
      <div className="px-4">
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-3 flex items-center gap-2" style={{ color: C.ink }}><Globe size={16} color={C.green} /> {t("Langue")}</p>
          <LangPicker lang={lang} onPick={onLang} />
        </div>
        <div className="rounded-2xl p-4 mt-3" style={cardStyle}>
          <Field label={t("Nom de votre activité")}><input className={inputCls} style={inputStyle} value={f.biz} onChange={(e) => up("biz", e.target.value)} /></Field>
          <Field label={t("Téléphone de l'activité (affiché sur les reçus)")}><input dir="ltr" className={inputCls} style={inputStyle} inputMode="tel" value={f.phone} onChange={(e) => up("phone", e.target.value)} /></Field>
          <span className="block text-sm font-medium mb-2" style={{ color: C.muted }}>{t("Vous êtes")}</span>
          <div className="flex flex-wrap gap-2 mb-3">{KINDS.map((k) => <Chip key={k.k} on={f.kind === k.k} onClick={() => up("kind", k.k)}>{k.e} {t(k.l)}</Chip>)}</div>
          <span className="block text-sm font-medium mb-2" style={{ color: C.muted }}>{t("Devise")}</span>
          <div className="flex flex-wrap gap-2 mb-3">{CURRENCIES.map((c) => <Chip key={c} on={f.cur === c} onClick={() => up("cur", c)}>{c}</Chip>)}</div>
          <Field label={t("Adresse (factures)")}><input className={inputCls} style={inputStyle} value={f.addr} onChange={(e) => up("addr", e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="NIU"><input className={inputCls} style={inputStyle} value={f.niu} onChange={(e) => up("niu", e.target.value)} /></Field>
            <Field label="RCCM"><input className={inputCls} style={inputStyle} value={f.rccm} onChange={(e) => up("rccm", e.target.value)} /></Field>
          </div>
          <Field label={t("Message en bas des factures")}><input className={inputCls} style={inputStyle} value={f.footer} onChange={(e) => up("footer", e.target.value)} /></Field>
          <Field label={t("Seuil de stock bas")}><input className={inputCls} style={inputStyle} inputMode="numeric" value={f.lowStock} onChange={(e) => up("lowStock", e.target.value.replace(/\D/g, ""))} /></Field>
          <Field label={t("Argent de départ en caisse")}><input className={inputCls} style={inputStyle} inputMode="numeric" value={f.opening} onChange={(e) => up("opening", e.target.value.replace(/\D/g, ""))} /></Field>
          <Field label={t("Objectif de ventes mensuel")}><input className={inputCls} style={inputStyle} inputMode="numeric" value={f.goal} onChange={(e) => up("goal", e.target.value.replace(/\D/g, ""))} /></Field>
        </div>
        <div className="rounded-2xl p-4 mt-3" style={cardStyle}>
          <p className="font-bold mb-1 flex items-center gap-2" style={{ color: C.ink }}><ShieldCheck size={16} color={C.green} /> {t("Sécurité")}</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Changez votre code principal (laissez vide pour le garder).")}</p>
          <input dir="ltr" className={inputCls + " tracking-widest text-lg"} style={inputStyle} inputMode="numeric" maxLength={4} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="••••" />
          {codeBad && <p className="text-xs mt-1" style={{ color: C.red }}>{t("Le code doit avoir 4 chiffres et ne pas être utilisé par un salarié.")}</p>}
        </div>
        <div className="mt-4"><Btn full disabled={codeBad || f.biz.trim().length < 2} onClick={() => { onSave({ biz: f.biz.trim(), kind: f.kind, cur: f.cur, phone: f.phone.trim(), opening: num(f.opening), goal: num(f.goal), lowStock: num(f.lowStock), addr: f.addr.trim(), niu: f.niu.trim(), rccm: f.rccm.trim(), footer: f.footer.trim() }, code.length === 4 ? code : null); setCode(""); }}><Check size={18} /> {t("Enregistrer les modifications")}</Btn></div>
        <div className="rounded-2xl p-4 mt-6" style={{ ...cardStyle, border: `1px solid ${C.red}33` }}>
          <p className="font-bold mb-1" style={{ color: C.red }}>{t("Tout remettre à zéro")}</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Efface toutes les données de l'application. Action définitive.")}</p>
          {!sure ? <Btn full ghost color={C.red} onClick={() => setSure(true)}><Trash2 size={18} /> {t("Remettre à zéro")}</Btn> : (
            <div className="flex gap-2"><Btn full color={C.red} onClick={onReset}>{t("Oui, tout effacer")}</Btn><Btn full ghost color={C.muted} onClick={() => setSure(false)}>{t("Annuler")}</Btn></div>
          )}
        </div>
      </div>
    </div>
  );
}


/* ───────────── Compte du créateur (cotisation annuelle) — À REMPLIR ───────────── */
const CREATOR = {
  name: "Ndji Engolo Charles Mouchet",
  activationAmount: PRICE,
  activationCurrency: PRICE_CUR,
  whatsapp: "",                                   // ex. "237677000000" (sans + ni espace)
  accounts: [                                     // numéros qui reçoivent les 12 700 FCFA / an
    { k: "Orange Money", num: "" },
    { k: "MTN MoMo", num: "" },
    { k: "Wave", num: "" },
    { k: "Airtel Money", num: "" },
    { k: "Carte bancaire", num: "" },
    { k: "Virement bancaire", num: "" },
  ],
  secret: "KASSA-CREATEUR-2026-A-CHANGER",       // phrase secrète : génère les codes d'activation
};
/* Assistant IA (Claude). Dans une vraie application, passez par votre serveur (clé API cachée). */
const AI_URL = "https://api.anthropic.com/v1/messages";
const AI_MODEL = "claude-sonnet-4-6";
const AI_HEADERS = { "Content-Type": "application/json" };

/* ───────────── Stockage (Claude, navigateur, application Android) ───────────── */
const KV = {
  async get(k) {
    try { if (window.storage) { const r = await window.storage.get(k); if (r && r.value) return r.value; } } catch (e) { /* absent */ }
    try { return localStorage.getItem(k); } catch (e) { return null; }
  },
  async set(k, v) {
    try { if (window.storage) { await window.storage.set(k, v); return; } } catch (e) { /* repli */ }
    try { localStorage.setItem(k, v); } catch (e) { /* ignoré */ }
  },
  async del(k) {
    try { if (window.storage) await window.storage.delete(k); } catch (e) { /* ignoré */ }
    try { localStorage.removeItem(k); } catch (e) { /* ignoré */ }
  },
};
const hash8 = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return String((h >>> 0) % 100000000).padStart(8, "0"); };
const activationCode = (ref) => hash8(`${ref}|${CREATOR.secret}`);

/* ───────────── Comptes d'argent (dépôt / retrait / virement) ───────────── */
const DEFAULT_ACCTS = [
  { id: "cash", name: "Espèces", type: "cash", code: "571", opening: 0 },
  { id: "om", name: "Orange Money", type: "mobile", code: "5212", opening: 0 },
  { id: "momo", name: "MTN MoMo", type: "mobile", code: "5213", opening: 0 },
  { id: "bank", name: "Banque", type: "bank", code: "521", opening: 0 },
  { id: "oth", name: "Autre", type: "other", code: "5219", opening: 0 },
];
const ACCT_TYPES = [{ k: "cash", l: "Caisse", e: "💵" }, { k: "mobile", l: "Mobile money", e: "📱" }, { k: "bank", l: "Banque", e: "🏦" }, { k: "other", l: "Autre", e: "👛" }];
const acctIcon = (type) => (ACCT_TYPES.find((x) => x.k === type) || ACCT_TYPES[3]).e;
const acctOfTx = (accts, method) => accts.find((a) => a.name === method) || accts[0];
const balances = (accts, cfg, txs, moves) => {
  const m = {};
  accts.forEach((a) => { m[a.id] = a.type === "cash" && a.id === "cash" ? cfg.opening || 0 : a.opening || 0; });
  txs.forEach((x) => { const a = acctOfTx(accts, x.method); m[a.id] += x.type === "in" ? x.amount : -x.amount; });
  moves.forEach((v) => { if (m[v.from] !== undefined) m[v.from] -= v.amount; if (m[v.to] !== undefined) m[v.to] += v.amount; });
  return m;
};
const totalBal = (accts, cfg, txs, moves) => Object.values(balances(accts, cfg, txs, moves)).reduce((s, x) => s + x, 0);

/* ───────────── Plan comptable OHADA (SYSCOHADA révisé, version simplifiée) ───────────── */
const OHADA = {
  "101": "Capital individuel / apports", "108": "Compte de l'exploitant (prélèvements)", "162": "Emprunts et dettes",
  "401": "Fournisseurs", "411": "Clients", "443": "État, TVA facturée",
  "521": "Banques", "571": "Caisse",
  "601": "Achats de marchandises", "602": "Achats de matières et fournitures", "605": "Autres achats (eau, énergie, loyer)",
  "618": "Frais de transport", "631": "Frais bancaires et mobile money", "641": "Impôts et taxes", "658": "Charges diverses",
  "661": "Rémunérations du personnel",
  "701": "Ventes de marchandises", "702": "Ventes de produits finis", "71": "Subventions d'exploitation", "758": "Produits divers",
};
const OHADA_CLASSES = { "1": "Capitaux", "4": "Tiers", "5": "Trésorerie", "6": "Charges", "7": "Produits" };
const acctLabel = (code, accts) => { const a = (accts || []).find((x) => x.code === code); return OHADA[code] || (a ? `Trésorerie – ${a.name}` : `Compte ${code}`); };
const IN_MAP = { "Encaissement client": "411", "Apport personnel": "101", "Prêt reçu": "162", "Subvention": "71", "Autre entrée": "758" };
const OUT_MAP = { "Salaire": "661", "Transport": "618", "Intrants / Aliments": "602", "Énergie / Loyer": "605", "Impôts / Taxes": "641", "Autre sortie": "658", "Frais bancaires / mobile": "631" };

function buildJournal(d) {
  const { cfg, txs, sales, accts, moves, regs } = d;
  const saleAcc = cfg.kind === "agriculteur" || cfg.kind === "eleveur" ? "702" : "701";
  const trOf = (name) => acctOfTx(accts, name).code;
  const dates = [...txs.map((x) => x.date), ...sales.map((x) => x.date), ...moves.map((x) => x.date)].sort();
  const start = dates[0] || today();
  const J = [];
  const push = (id, date, j, lib, lines) => { const l = lines.filter((q) => q[1] || q[2]); if (l.length) J.push({ id, date, j, lib, l }); };
  accts.forEach((a) => { const o = a.id === "cash" ? cfg.opening || 0 : a.opening || 0; if (o > 0) push("an" + a.id, start, "AN", `À-nouveau – ${a.name}`, [[a.code, o, 0], ["101", 0, o]]); });
  sales.filter((s) => s.method === "À crédit").forEach((s) => push("s" + s.id, s.date, "VT", `Vente à crédit ${s.name} × ${s.qty}${s.client ? ` – ${s.client}` : ""}`, [["411", s.total, 0], [saleAcc, 0, s.total]]));
  txs.forEach((x) => {
    const tr = trOf(x.method); const tva = x.tva || 0; const lib = txLabel(x);
    if (x.type === "in") {
      if (x.cat === "Vente") push("t" + x.id, x.date, "VT", lib, [[tr, x.amount, 0], [saleAcc, 0, x.amount - tva], ["443", 0, tva]]);
      else push("t" + x.id, x.date, "TR", lib, [[tr, x.amount, 0], [IN_MAP[x.cat] || "758", 0, x.amount]]);
    } else {
      const pay = x.ref && x.ref.k === "Paiement";
      const acc = x.cat === "Achat fournisseur" ? (pay ? "401" : "601") : OUT_MAP[x.cat] || "658";
      push("t" + x.id, x.date, x.cat === "Achat fournisseur" ? "AC" : "TR", lib, [[acc, x.amount, 0], [tr, 0, x.amount]]);
    }
  });
  moves.forEach((v) => {
    const from = accts.find((a) => a.id === v.from); const to = accts.find((a) => a.id === v.to);
    const lib = v.kind === "deposit" ? "Dépôt" : v.kind === "withdraw" ? "Retrait" : "Virement";
    const dr = to ? to.code : "108"; const cr = from ? from.code : "101";
    push("m" + v.id, v.date, "TR", `${lib}${v.note ? ` – ${v.note}` : ""}`, [[dr, v.amount, 0], [cr, 0, v.amount]]);
  });
  (regs.led || []).forEach((e) => push("l" + e.id, e.date, e.j || "OD", e.lib, e.l));
  return J.sort((a, b) => a.date.localeCompare(b.date));
}
function trialBalance(J) {
  const m = {};
  J.forEach((e) => e.l.forEach(([acc, dr, cr]) => { m[acc] = m[acc] || { acc, dr: 0, cr: 0 }; m[acc].dr += dr || 0; m[acc].cr += cr || 0; }));
  return Object.values(m).sort((a, b) => a.acc.localeCompare(b.acc));
}

/* ───────────── Montant en lettres (factures) ───────────── */
function enLettres(n) {
  n = Math.round(n || 0);
  if (n === 0) return "zéro";
  const U = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const T = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
  const b100 = (x) => {
    if (x < 20) return U[x];
    if (x < 70) { const d = Math.floor(x / 10), u = x % 10; return T[d] + (u === 1 ? " et un" : u ? "-" + U[u] : ""); }
    if (x < 80) { const u = x - 60; return "soixante" + (u === 11 ? " et onze" : "-" + U[u]); }
    const u = x - 80; return "quatre-vingt" + (u === 0 ? "s" : "-" + U[u]);
  };
  const b1000 = (x) => {
    const c = Math.floor(x / 100), r = x % 100; let s = "";
    if (c) s += (c === 1 ? "cent" : U[c] + " cent") + (r === 0 && c > 1 ? "s" : "");
    if (r) s += (s ? " " : "") + b100(r);
    return s;
  };
  const parts = []; const sc = [[1e9, "milliard"], [1e6, "million"]];
  let rest = n;
  sc.forEach(([v, name]) => { const q = Math.floor(rest / v); if (q) { parts.push(b1000(q) + " " + name + (q > 1 ? "s" : "")); rest %= v; } });
  const th = Math.floor(rest / 1000); rest %= 1000;
  if (th) parts.push((th === 1 ? "" : b1000(th) + " ") + "mille");
  if (rest) parts.push(b1000(rest));
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

/* ───────────── Documents : calculs, HTML imprimable ───────────── */
const docTotals = (doc) => {
  const ht = (doc.lines || []).reduce((s, l) => s + (l.qty || 0) * (l.price || 0), 0);
  const tva = Math.round((ht * (Number(doc.tva) || 0)) / 100);
  return { ht, tva, ttc: ht + tva };
};
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DOC_LABEL = { devis: "DEVIS", facture: "FACTURE" };
function docHtml(doc, cfg) {
  const tot = docTotals(doc); const accent = C.green;
  const rows = doc.lines.map((l) => `<tr><td>${esc(l.desc)}</td><td class="r">${l.qty}</td><td class="r">${fmt(l.price)}</td><td class="r">${fmt(l.qty * l.price)}</td></tr>`).join("");
  const legal = [cfg.niu && `NIU : ${esc(cfg.niu)}`, cfg.rccm && `RCCM : ${esc(cfg.rccm)}`].filter(Boolean).join(" · ");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${DOC_LABEL[doc.type]} ${esc(doc.no)}</title><style>
  @page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Georgia,'Times New Roman',serif;color:#14283C;margin:0;font-size:13px}
  .top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid ${accent};padding-bottom:12px}
  h1{margin:0;font-size:26px;letter-spacing:1px;color:${accent}}h2{margin:0;font-size:18px}.m{color:#6B7A89;font-size:12px;line-height:1.5}
  .box{margin:16px 0;display:flex;justify-content:space-between;gap:16px}.box div{flex:1;background:#F2F7F4;padding:10px 12px;border-radius:6px}
  table{width:100%;border-collapse:collapse;margin-top:8px}th{background:${accent};color:#fff;text-align:left;padding:8px;font-size:12px}
  td{padding:8px;border-bottom:1px solid #E1E9E4;vertical-align:top}.r{text-align:right;white-space:nowrap}
  .tot{margin-left:auto;width:55%;margin-top:12px}.tot div{display:flex;justify-content:space-between;padding:5px 8px}.tot .g{background:${accent};color:#fff;font-weight:bold;font-size:15px;border-radius:4px}
  .words{margin-top:16px;font-style:italic}.foot{margin-top:36px;display:flex;justify-content:space-between}.sig{width:40%;border-top:1px solid #14283C;padding-top:6px;text-align:center;font-size:12px}
  .small{margin-top:28px;text-align:center;color:#6B7A89;font-size:11px}
  </style></head><body>
  <div class="top"><div><h2>${esc(cfg.biz)}</h2><div class="m">${esc(cfg.addr || "")}${cfg.addr ? "<br>" : ""}${cfg.phone ? "Tél : " + esc(cfg.phone) + "<br>" : ""}${legal}</div></div>
  <div style="text-align:right"><h1>${DOC_LABEL[doc.type]}</h1><div class="m">N° ${esc(doc.no)}<br>Date : ${esc(dstr(doc.date, { day: "numeric", month: "long", year: "numeric" }))}${doc.due ? `<br>${doc.type === "devis" ? "Valable jusqu'au" : "Échéance"} : ${esc(dstr(doc.due, { day: "numeric", month: "long", year: "numeric" }))}` : ""}</div></div></div>
  <div class="box"><div><b>Client</b><br>${esc(doc.client || "—")}${doc.clientPhone ? "<br>" + esc(doc.clientPhone) : ""}</div><div><b>Statut</b><br>${esc(doc.status)}</div></div>
  <table><thead><tr><th>Désignation</th><th class="r">Qté</th><th class="r">Prix unitaire</th><th class="r">Montant (${esc(cfg.cur)})</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="tot"><div><span>Total HT</span><span>${fmt(tot.ht)}</span></div>${Number(doc.tva) ? `<div><span>TVA ${doc.tva} %</span><span>${fmt(tot.tva)}</span></div>` : ""}<div class="g"><span>Total TTC</span><span>${fmt(tot.ttc)} ${esc(cfg.cur)}</span></div></div>
  <p class="words">Arrêté la présente ${doc.type === "devis" ? "offre" : "facture"} à la somme de <b>${esc(enLettres(tot.ttc))} ${esc(cfg.cur)}</b>.</p>
  ${doc.note ? `<p class="m">${esc(doc.note)}</p>` : ""}
  <div class="foot"><div class="sig">Le client</div><div class="sig">${esc(cfg.biz)}</div></div>
  <div class="small">${esc(cfg.footer || "Merci pour votre confiance.")}</div>
  </body></html>`;
}
function printHtml(html) {
  try {
    const fr = document.createElement("iframe");
    fr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(fr);
    fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close();
    setTimeout(() => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { /* impression indisponible */ } setTimeout(() => fr.remove(), 4000); }, 350);
    return true;
  } catch (e) { return false; }
}
const docText = (doc, cfg) => {
  const tot = docTotals(doc);
  return [`📄 ${DOC_LABEL[doc.type]} N° ${doc.no}`, cfg.biz, ...(cfg.phone ? [`📞 ${cfg.phone}`] : []), dstr(doc.date, { day: "numeric", month: "long", year: "numeric" }), doc.client ? `${t("Client :")} ${doc.client}` : "", "",
    ...doc.lines.map((l) => `• ${l.desc} — ${l.qty} × ${fmt(l.price)} = ${fmt(l.qty * l.price)}`), "",
    ...(Number(doc.tva) ? [`HT : ${fmt(tot.ht)} ${cfg.cur}`, `TVA ${doc.tva}% : ${fmt(tot.tva)} ${cfg.cur}`] : []), `${t("Total")} : ${fmt(tot.ttc)} ${cfg.cur}`, "", t("Merci pour votre confiance !")].join("\n");
};

/* ───────────── Thèmes, modules, menu ───────────── */
const THEMES = [
  { k: "emeraude", l: "Émeraude", a: "#0E7C5A", d: "#08573F" },
  { k: "ocean", l: "Océan", a: "#1F6FEB", d: "#164FA8" },
  { k: "violet", l: "Violet", a: "#7A4DD8", d: "#5530A3" },
  { k: "terre", l: "Terre", a: "#B5651D", d: "#7F4413" },
  { k: "rose", l: "Rose", a: "#D6336C", d: "#9C2150" },
  { k: "graphite", l: "Graphite", a: "#475569", d: "#1E293B" },
];
const GROUPS = [
  { k: "vente", l: "Vente quotidienne", i: ShoppingCart },
  { k: "docs", l: "Documents", i: FileText },
  { k: "stock", l: "Stocks", i: Warehouse },
  { k: "achats", l: "Achats", i: Truck },
  { k: "treso", l: "Trésorerie", i: Landmark },
  { k: "rh", l: "RH", i: Users },
  { k: "admin", l: "Administration", i: Cog },
];
const MODS = [
  { k: "vendre", g: "vente", l: "Caisse · nouvelle vente", i: ShoppingCart, kw: "vendre vente encaisser caisse enregistreuse point de vente", act: "sale" },
  { k: "ventes", g: "vente", l: "Produits et prix", i: Package, kw: "produit article stock prix catalogue" },
  { k: "clients", g: "vente", l: "Clients", i: Users, kw: "client crédit fidélité contact" },
  { k: "historique", g: "vente", l: "Historique des ventes", i: Clock, kw: "historique ventes reçus recherche" },
  { k: "devis", g: "docs", l: "Devis", i: FileText, kw: "devis proposition offre prix" },
  { k: "factures", g: "docs", l: "Factures clients", i: Receipt, kw: "facture imprimer pdf tva client" },
  { k: "fidelite", g: "docs", l: "Fidélisation", i: Gift, kw: "fidélité points récompense bronze argent or" },
  { k: "depots", g: "stock", l: "Dépôts", i: Warehouse, kw: "dépôt entrepôt magasin stock" },
  { k: "packs", g: "stock", l: "Packs", i: Boxes, kw: "pack lot composition promotion" },
  { k: "distribution", g: "stock", l: "Distribution", i: Send, kw: "distribution transfert répartir dépôts" },
  { k: "fournisseurs", g: "achats", l: "Fournisseurs", i: Truck, kw: "fournisseur achat dette" },
  { k: "commandes", g: "achats", l: "Commandes", i: ClipboardList, kw: "commande besoin acheter" },
  { k: "bc", g: "achats", l: "Bons de commande", i: ClipboardList, kw: "bon de commande bc" },
  { k: "rec", g: "achats", l: "Réceptions", i: PackageCheck, kw: "réception livraison marchandise" },
  { k: "ff", g: "achats", l: "Factures fournisseurs", i: Receipt, kw: "facture fournisseur dette payer" },
  { k: "rf", g: "achats", l: "Retours fournisseurs", i: Undo2, kw: "retour fournisseur avoir" },
  { k: "contrats", g: "achats", l: "Contrats", i: FileSignature, kw: "contrat accord fournisseur échéance" },
  { k: "comptes", g: "treso", l: "Comptes · dépôt et retrait", i: ArrowLeftRight, kw: "dépôt retrait virement compte orange money mtn banque espèces solde" },
  { k: "caisse", g: "treso", l: "Journal de caisse", i: Wallet, kw: "caisse entrée sortie dépense" },
  { k: "creances", g: "treso", l: "Créances", i: TrendingUp, kw: "créance client doit encaisser" },
  { k: "dettes", g: "treso", l: "Dettes", i: TrendingDown, kw: "dette fournisseur salaire payer" },
  { k: "compta", g: "treso", l: "Comptabilité OHADA", i: Calculator, kw: "comptabilité ohada syscohada journal bilan résultat balance" },
  { k: "pilotage", g: "treso", l: "Aide au pilotage (IA)", i: Sparkles, kw: "pilotage analyse conseil ia claude gestion" },
  { k: "salaries", g: "rh", l: "Salaires", i: Banknote, kw: "salaire salarié employé personnel" },
  { k: "temps", g: "rh", l: "Temps de travail", i: Clock, kw: "heures temps travail pointage" },
  { k: "absences", g: "rh", l: "Absences", i: UserX, kw: "absence congé maladie" },
  { k: "paie", g: "rh", l: "Paiements du personnel", i: Coins, kw: "paiement paie salaire net retenue" },
  { k: "createur", g: "admin", l: "Tableau de bord créateur", i: ShieldCheck, kw: "créateur tableau de bord abonnements activations revenus", admin: true },
  { k: "utilisateurs", g: "admin", l: "Utilisateurs", i: Users, kw: "utilisateur accès droits code salarié", admin: true },
  { k: "parametres", g: "admin", l: "Paramètres", i: Cog, kw: "paramètres langue devise réglages", admin: true },
  { k: "abonnement", g: "admin", l: "Mon abonnement", i: CreditCard, kw: "abonnement cotisation créateur paiement annuel", admin: true },
  { k: "perso", g: "admin", l: "Personnaliser mon espace", i: Palette, kw: "personnaliser couleur thème raccourcis menu", all: true },
  { k: "guide", g: "admin", l: "Guide d'utilisation", i: BookOpen, kw: "guide aide mode d'emploi", all: true },
];
const TOP = [
  { k: "dash", l: "Accueil", i: LayoutDashboard, kw: "accueil tableau de bord" },
  { k: "ia", l: "Assistant Kassa IA", i: Sparkles, kw: "assistant ia claude aide question" },
  { k: "agenda", l: "Agenda", i: CalendarDays, kw: "agenda rappel rendez-vous" },
  { k: "rapports", l: "Rapports", i: BarChart3, kw: "rapport export csv résultat" },
];
const ALL_MODS = [...TOP, ...MODS];
const modOf = (k) => ALL_MODS.find((m) => m.k === k);
const DEFAULT_EMP_PERMS = ["ventes", "caisse", "agenda"];
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* ───────────── Comptes : dépôt, retrait, virement ───────────── */
const MOVE_KINDS = [
  { k: "deposit", l: "Dépôt", c: "#0E7C5A", i: ArrowDownLeft },
  { k: "withdraw", l: "Retrait", c: "#E4572E", i: ArrowUpRight },
  { k: "transfer", l: "Virement", c: "#2F80ED", i: ArrowLeftRight },
];
function MoveSheet({ kind0, acct0, accts, bal, cur, onClose, onSubmit }) {
  const cashId = accts[0].id;
  const preset = (k, a) => {
    const other = (x) => (x === cashId ? "ext" : cashId);
    if (k === "deposit") return { from: other(a), to: a };
    if (k === "withdraw") return { from: a, to: other(a) };
    return { from: a, to: accts.find((x) => x.id !== a)?.id || a };
  };
  const first = acct0 || (kind0 === "deposit" ? accts[1]?.id : accts[1]?.id) || cashId;
  const [kind, setKind] = useState(kind0 || "deposit");
  const [ft, setFt] = useState(preset(kind0 || "deposit", first));
  const [amount, setAmount] = useState(""); const [fee, setFee] = useState(""); const [note, setNote] = useState("");
  const pickKind = (k) => { setKind(k); setFt(preset(k, kind === "deposit" ? ft.to : ft.from)); };
  const extLabel = kind === "deposit" ? t("Extérieur (apport personnel)") : t("Extérieur (prélèvement personnel)");
  const opts = [...accts.map((a) => ({ v: a.id, l: `${acctIcon(a.type)} ${t(a.name)}` })), ...(kind === "transfer" ? [] : [{ v: "ext", l: `🌍 ${extLabel}` }])];
  const amt = num(amount); const f = num(fee);
  const payer = ft.from !== "ext" ? ft.from : ft.to;
  const short = ft.from !== "ext" && amt + (ft.from === payer ? f : 0) > (bal[ft.from] || 0);
  const same = ft.from === ft.to;
  const col = (MOVE_KINDS.find((x) => x.k === kind) || {}).c;
  return (
    <Sheet title={t("Mouvement d'argent")} onClose={onClose}>
      <div className="flex gap-2 mb-4">{MOVE_KINDS.map((m) => <Chip key={m.k} on={kind === m.k} color={m.c} onClick={() => pickKind(m.k)}>{t(m.l)}</Chip>)}</div>
      <Field label={t("De (source)")}>
        <select className={inputCls} style={inputStyle} value={ft.from} onChange={(e) => setFt({ ...ft, from: e.target.value })}>{opts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
      </Field>
      <Field label={t("Vers (destination)")}>
        <select className={inputCls} style={inputStyle} value={ft.to} onChange={(e) => setFt({ ...ft, to: e.target.value })}>{opts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
      </Field>
      <Field label={`${t("Montant")} (${cur})`}><input className={inputCls + " text-xl font-bold"} style={inputStyle} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={`${t("Frais")} (${cur})`}><input className={inputCls} style={inputStyle} inputMode="numeric" value={fee} onChange={(e) => setFee(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field>
        <Field label={t("Note (facultatif)")}><input className={inputCls} style={inputStyle} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
      </div>
      {ft.from !== "ext" && <p className="text-xs mb-2" style={{ color: short ? C.red : C.muted }}>{short ? t("Solde insuffisant : {amt}", { amt: `${fmt(bal[ft.from] || 0)} ${cur}` }) : t("Solde disponible : {amt}", { amt: `${fmt(bal[ft.from] || 0)} ${cur}` })}</p>}
      {same && <p className="text-xs mb-2" style={{ color: C.red }}>{t("Choisissez deux comptes différents.")}</p>}
      <Btn full color={col} disabled={!amt || short || same} onClick={() => { onSubmit({ kind, from: ft.from, to: ft.to, amount: amt, fee: f, note: note.trim(), payer }); onClose(); }}>{t("Valider le mouvement")}</Btn>
    </Sheet>
  );
}

function AcctSheet({ item, cur, canDelete, usedNames, onClose, onSave, onDelete }) {
  const [name, setName] = useState(item?.name || ""); const [type, setType] = useState(item?.type || "mobile");
  const [code, setCode] = useState(item?.code || "5214"); const [opening, setOpening] = useState(item ? String(item.opening || 0) : "");
  const isCash = item?.id === "cash";
  const dup = usedNames.filter((n) => n !== item?.name).includes(name.trim());
  return (
    <Sheet title={item ? t("Modifier le compte") : t("Nouveau compte")} onClose={onClose}>
      <Field label={t("Nom du compte")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Wave, Afriland, Coopérative…" disabled={isCash} /></Field>
      {!isCash && <>
        <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{t("Type")}</span>
        <div className="flex flex-wrap gap-2 mb-3">{ACCT_TYPES.map((x) => <Chip key={x.k} on={type === x.k} onClick={() => setType(x.k)}>{x.e} {t(x.l)}</Chip>)}</div>
        <Field label={`${t("Solde de départ")} (${cur})`}><input className={inputCls} style={inputStyle} inputMode="numeric" value={opening} onChange={(e) => setOpening(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field>
      </>}
      {isCash && <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Le solde de départ des espèces se règle dans Paramètres.")}</p>}
      <Field label={t("Numéro de compte OHADA")}><input dir="ltr" className={inputCls} style={inputStyle} inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} /></Field>
      {dup && <p className="text-xs mb-2" style={{ color: C.red }}>{t("Ce nom existe déjà.")}</p>}
      <div className="flex gap-2">
        {item && canDelete && <Btn color={C.red} ghost onClick={() => { onDelete(item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={!name.trim() || dup || code.length < 3} onClick={() => { onSave({ id: item?.id || uid(), name: name.trim(), type: isCash ? "cash" : type, code, opening: isCash ? 0 : num(opening) }, item?.name); onClose(); }}>{t("Enregistrer")}</Btn>
      </div>
    </Sheet>
  );
}

function Comptes({ d, api }) {
  const { cfg, accts, txs, moves } = d; const cur = cfg.cur;
  const bal = balances(accts, cfg, txs, moves);
  const total = Object.values(bal).reduce((s, x) => s + x, 0);
  const name = (id) => (id === "ext" ? t("Extérieur") : t((accts.find((a) => a.id === id) || {}).name || "?"));
  return (
    <div>
      <PageHead title={t("Comptes")} sub={t("Dépôts, retraits et virements")} action={<Btn small ghost onClick={() => api.open({ k: "acct" })}><Plus size={16} /> {t("Compte")}</Btn>} />
      <div className="px-4">
        <div className="rounded-3xl p-5" style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.greenDark})` }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,.7)" }}>{t("Total de tous les comptes")}</p>
          <p className="text-4xl font-black text-white" dir="ltr">{fmt(total)} <span className="text-lg" style={{ color: C.gold }}>{cur}</span></p>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {MOVE_KINDS.map((m) => { const I = m.i; return <Btn key={m.k} color={m.c} onClick={() => api.open({ k: "move", kind: m.k })}><I size={16} /> {t(m.l)}</Btn>; })}
        </div>
        <div className="space-y-3 mt-4">
          {accts.map((a) => (
            <div key={a.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: C.green + "15" }}>{acctIcon(a.type)}</span>
                <button className="flex-1 min-w-0" style={START} onClick={() => api.open({ k: "acct", item: a })}>
                  <p className="font-bold truncate" style={{ color: C.ink }}>{t(a.name)}</p>
                  <p className="text-xs" style={{ color: C.muted }}>OHADA {a.code}</p>
                </button>
                <b className="text-lg" style={{ color: bal[a.id] < 0 ? C.red : C.ink }} dir="ltr">{fmt(bal[a.id])} {cur}</b>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <Btn small ghost color={C.green} onClick={() => api.open({ k: "move", kind: "deposit", acct: a.id })}><ArrowDownLeft size={15} /> {t("Dépôt")}</Btn>
                <Btn small ghost color={C.red} onClick={() => api.open({ k: "move", kind: "withdraw", acct: a.id })}><ArrowUpRight size={15} /> {t("Retrait")}</Btn>
              </div>
            </div>
          ))}
        </div>
        <p className="font-bold mt-5 mb-1" style={{ color: C.ink }}>{t("Derniers mouvements")}</p>
        <div className="rounded-2xl px-4" style={cardStyle}>
          {moves.slice(0, 30).map((v) => {
            const mk = MOVE_KINDS.find((x) => x.k === v.kind) || MOVE_KINDS[2];
            return (
              <div key={v.id} className="flex items-center gap-3 py-3 border-b last:border-0" style={{ borderColor: C.line }}>
                <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: mk.c + "18", color: mk.c }}><mk.i size={16} /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: C.ink }}>{t(mk.l)} · {name(v.from)} → {name(v.to)}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{relDay(v.date)}{v.note ? ` · ${v.note}` : ""}</p>
                </div>
                <b className="text-sm" style={{ color: mk.c }} dir="ltr">{fmt(v.amount)} {cur}</b>
              </div>
            );
          })}
          {!moves.length && <p className="text-sm py-6 text-center" style={{ color: C.muted }}>{t("Aucun mouvement. Déposez ou retirez de l'argent d'un compte pour commencer.")}</p>}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Historique des ventes ───────────── */
function Historique({ d, open }) {
  const { cfg, sales } = d; const cur = cfg.cur;
  const [q, setQ] = useState(""); const [per, setPer] = useState("7");
  const from = per === "all" ? "0000" : per === "m" ? today().slice(0, 7) : ymd(addDays(-Number(per) + 1));
  const list = sales.filter((s) => (per === "m" ? s.date.slice(0, 7) >= from : s.date >= from) && (!q.trim() || norm(`${s.name} ${s.client || ""} ${s.method}`).includes(norm(q))));
  const total = list.reduce((s, x) => s + x.total, 0);
  return (
    <div>
      <PageHead title={t("Historique des ventes")} sub={`${list.length} ${t("vente(s)")} · ${fmt(total)} ${cur}`} />
      <div className="px-4">
        <div className="relative mb-3">
          <Search size={16} color={C.muted} className="absolute top-1/2 -translate-y-1/2 start-3" style={{ insetInlineStart: 12 }} />
          <input className={inputCls} style={{ ...inputStyle, paddingInlineStart: 36 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Produit, client, mode de paiement…")} />
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {[["1", "Aujourd'hui"], ["7", "7 jours"], ["m", "Ce mois"], ["all", "Tout"]].map(([k, l]) => <Chip key={k} on={per === k} onClick={() => setPer(k)}>{t(l)}</Chip>)}
        </div>
        <div className="rounded-2xl px-4" style={cardStyle}>
          {list.slice(0, 100).map((s) => (
            <button key={s.id} onClick={() => open({ k: "receipt", sale: s })} className="w-full flex items-center justify-between py-3 border-b last:border-0 gap-2" style={{ borderColor: C.line, ...START }}>
              <div><p className="text-sm font-semibold" style={{ color: C.ink }}>{s.name} × {s.qty}</p><p className="text-xs" style={{ color: C.muted }}>N° {String(s.no || 0).padStart(4, "0")} · {relDay(s.date)} · {t(s.method)}{s.client ? ` · ${s.client}` : ""}</p></div>
              <b style={{ color: s.method === "À crédit" ? "#B9710C" : C.green }}>{fmt(s.total)} {cur}</b>
            </button>
          ))}
          {!list.length && <p className="text-sm py-6 text-center" style={{ color: C.muted }}>{t("Aucune vente trouvée.")}</p>}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Fidélisation ───────────── */
function Fidelite({ d, api }) {
  const { cfg, clients } = d;
  const list = [...clients].sort((a, b) => (b.points || 0) - (a.points || 0));
  const msg = (c) => t("Bonjour {name}, vous avez {n} points de fidélité chez {biz}. Passez les utiliser !", { name: c.name, n: c.points || 0, biz: cfg.biz });
  return (
    <div>
      <PageHead title={t("Fidélisation")} sub={t("1 point par tranche de 1 000 dépensée")} />
      <div className="px-4">
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[["Bronze", "0+", "#B9710C"], ["Argent", "50+", "#6B7A89"], ["Or", "200+", "#C79A12"]].map(([n, p, c]) => (
            <div key={n} className="rounded-2xl p-3 text-center" style={cardStyle}><p className="font-extrabold" style={{ color: c }}>{t(n)}</p><p className="text-xs" style={{ color: C.muted }}>{p} {t("pts")}</p></div>
          ))}
        </div>
        <div className="space-y-3">
          {list.map((c) => (
            <div key={c.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-center justify-between gap-2">
                <div><p className="font-bold" style={{ color: C.ink }}>{c.name}</p><p className="text-xs font-semibold flex items-center gap-1" style={{ color: "#B9710C" }}><Star size={13} /> {c.points || 0} {t("pts")} · {t(tier(c.points || 0))}</p></div>
                <div className="flex gap-2">
                  {c.phone && <a href={waLink(msg(c), c.phone)} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm rounded-xl font-semibold" style={{ background: "#25A24422", color: "#1B7F33" }}>WhatsApp</a>}
                  <Btn small disabled={!(c.points > 0)} onClick={() => api.open({ k: "amount", label: t("Points à utiliser"), title: `${t("Utiliser des points")} – ${c.name}`, hint: t("Disponible : {n} points.", { n: c.points || 0 }), cta: t("Utiliser"), color: C.gold, onSubmit: (n) => api.usePoints(c, n) })}>{t("Utiliser")}</Btn>
                </div>
              </div>
            </div>
          ))}
          {!list.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucun client pour le moment.")}</p>}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Créances et dettes ───────────── */
function Creances({ d, api }) {
  const { cfg, clients } = d; const cur = cfg.cur;
  const list = clients.filter((c) => c.debt > 0).sort((a, b) => b.debt - a.debt);
  const total = list.reduce((s, c) => s + c.debt, 0);
  return (
    <div>
      <PageHead title={t("Créances")} sub={t("À encaisser : {amt}", { amt: `${fmt(total)} ${cur}` })} />
      <div className="px-4 space-y-3">
        {list.map((c) => (
          <div key={c.id} className="rounded-2xl p-4 flex items-center justify-between gap-2" style={cardStyle}>
            <div><p className="font-bold" style={{ color: C.ink }}>{c.name}</p><p className="text-xl font-extrabold" style={{ color: C.red }}>{fmt(c.debt)} {cur}</p></div>
            <div className="flex gap-2">
              {c.phone && <a href={waLink(t("Bonjour {name}, petit rappel : il vous reste {amt} à régler chez {biz}. Merci !", { name: c.name, amt: `${fmt(c.debt)} ${cur}`, biz: cfg.biz }), c.phone)} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm rounded-xl font-semibold" style={{ background: "#25A24422", color: "#1B7F33" }}>WhatsApp</a>}
              <Btn small onClick={() => api.collectSheet(c)}>{t("Encaisser")}</Btn>
            </div>
          </div>
        ))}
        {!list.length && <div className="rounded-2xl p-6 text-center" style={cardStyle}><p className="text-3xl mb-2">🎉</p><p className="text-sm" style={{ color: C.muted }}>{t("Aucune créance : tous vos clients ont réglé.")}</p></div>}
      </div>
    </div>
  );
}
function Dettes({ d, api }) {
  const { cfg, suppliers, employees } = d; const cur = cfg.cur; const mk = today().slice(0, 7);
  const sup = suppliers.filter((s) => s.debt > 0);
  const sal = employees.filter((e) => e.paidMonth !== mk);
  const total = sup.reduce((s, x) => s + x.debt, 0) + sal.reduce((s, e) => s + e.salary, 0);
  return (
    <div>
      <PageHead title={t("Dettes")} sub={t("À payer : {amt}", { amt: `${fmt(total)} ${cur}` })} />
      <div className="px-4 space-y-3">
        {sup.map((s) => (
          <div key={s.id} className="rounded-2xl p-4 flex items-center justify-between gap-2" style={cardStyle}>
            <div><p className="font-bold" style={{ color: C.ink }}>{s.name}</p><p className="text-xs" style={{ color: C.muted }}>{t("Fournisseur")}</p><p className="text-xl font-extrabold" style={{ color: C.red }}>{fmt(s.debt)} {cur}</p></div>
            <Btn small onClick={() => api.paySheet(s)}>{t("Payer")}</Btn>
          </div>
        ))}
        {sal.map((e) => (
          <div key={e.id} className="rounded-2xl p-4 flex items-center justify-between gap-2" style={cardStyle}>
            <div><p className="font-bold" style={{ color: C.ink }}>{e.name}</p><p className="text-xs" style={{ color: C.muted }}>{t("Salaire du mois")}</p><p className="text-xl font-extrabold" style={{ color: "#B9710C" }}>{fmt(e.salary)} {cur}</p></div>
            <Btn small onClick={() => api.open({ k: "pay", emp: e })}>{t("Payer")}</Btn>
          </div>
        ))}
        {!sup.length && !sal.length && <div className="rounded-2xl p-6 text-center" style={cardStyle}><p className="text-3xl mb-2">✅</p><p className="text-sm" style={{ color: C.muted }}>{t("Aucune dette en cours.")}</p></div>}
      </div>
    </div>
  );
}

/* ───────────── Devis et factures ───────────── */
const TVA_RATES = ["0", "5", "10", "18", "19.25"];
const DOC_STATUS = {
  devis: ["Brouillon", "Envoyé", "Accepté", "Refusé"],
  facture: ["Brouillon", "À encaisser", "Payée", "Annulée"],
};
const statusColor = (s) => ({ "Payée": C.green, "Accepté": C.green, "À encaisser": "#B9710C", "Envoyé": C.blue, "Refusé": C.red, "Annulée": C.red }[s] || C.muted);

function DocSheet({ type, item, cfg, clients, products, onClose, onSave }) {
  const [clientId, setClientId] = useState(item?.clientId || "");
  const [client, setClient] = useState(item?.client || "");
  const [phone, setPhone] = useState(item?.clientPhone || "");
  const [lines, setLines] = useState(item?.lines?.length ? item.lines : [{ desc: "", qty: 1, price: 0 }]);
  const [tva, setTva] = useState(item ? String(item.tva) : "0");
  const [due, setDue] = useState(item?.due || ymd(addDays(type === "devis" ? 30 : 15)));
  const [note, setNote] = useState(item?.note || "");
  const setLine = (i, k, v) => setLines((a) => a.map((l, j) => (j === i ? { ...l, [k]: v } : l)));
  const pickClient = (id) => { setClientId(id); const c = clients.find((x) => x.id === id); if (c) { setClient(c.name); setPhone(c.phone || ""); } };
  const addProduct = (id) => { const p = products.find((x) => x.id === id); if (!p) return; setLines((a) => [...a.filter((l) => l.desc || l.price), { desc: p.name, qty: 1, price: p.price, pid: p.id }]); };
  const doc = { ...(item || {}), type, lines, tva };
  const tot = docTotals(doc);
  const ok = client.trim() && lines.some((l) => l.desc.trim() && l.qty > 0 && l.price > 0);
  return (
    <Sheet title={`${item ? t("Modifier") : t("Nouveau")} ${t(type === "devis" ? "devis" : "facture")}`} onClose={onClose}>
      {clients.length > 0 && (
        <Field label={t("Client existant")}>
          <select className={inputCls} style={inputStyle} value={clientId} onChange={(e) => pickClient(e.target.value)}><option value="">{t("Choisir un client…")}</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </Field>
      )}
      <div className="grid grid-cols-2 gap-3">
        <Field label={t("Nom du client")}><input className={inputCls} style={inputStyle} value={client} onChange={(e) => { setClient(e.target.value); setClientId(""); }} /></Field>
        <Field label={t("Téléphone")}><input dir="ltr" className={inputCls} style={inputStyle} inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
      </div>
      <p className="text-sm font-bold mb-2" style={{ color: C.ink }}>{t("Lignes")}</p>
      {products.length > 0 && (
        <select className={inputCls + " mb-3"} style={inputStyle} value="" onChange={(e) => addProduct(e.target.value)}><option value="">+ {t("Ajouter un produit du catalogue")}</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name} — {fmt(p.price)}</option>)}</select>
      )}
      {lines.map((l, i) => (
        <div key={i} className="rounded-xl p-3 mb-2" style={{ background: C.bg }}>
          <input className={inputCls + " mb-2"} style={inputStyle} value={l.desc} onChange={(e) => setLine(i, "desc", e.target.value)} placeholder={t("Désignation")} />
          <div className="grid grid-cols-3 gap-2 items-center">
            <input className={inputCls} style={inputStyle} inputMode="numeric" value={l.qty || ""} onChange={(e) => setLine(i, "qty", num(e.target.value))} placeholder={t("Qté")} />
            <input className={inputCls} style={inputStyle} inputMode="numeric" value={l.price || ""} onChange={(e) => setLine(i, "price", num(e.target.value))} placeholder={t("Prix")} />
            <div className="flex items-center justify-between"><b className="text-sm" style={{ color: C.ink }}>{fmt(l.qty * l.price)}</b>{lines.length > 1 && <button onClick={() => setLines((a) => a.filter((_, j) => j !== i))}><Trash2 size={16} color={C.red} /></button>}</div>
          </div>
        </div>
      ))}
      <Btn small ghost onClick={() => setLines((a) => [...a, { desc: "", qty: 1, price: 0 }])}><Plus size={16} /> {t("Ajouter une ligne")}</Btn>
      <span className="block text-sm font-medium mt-4 mb-1" style={{ color: C.muted }}>{t("TVA (%)")}</span>
      <div className="flex flex-wrap gap-2 mb-3">{TVA_RATES.map((r) => <Chip key={r} on={tva === r} onClick={() => setTva(r)}>{r} %</Chip>)}</div>
      <Field label={type === "devis" ? t("Valable jusqu'au") : t("Échéance")}><input type="date" className={inputCls} style={inputStyle} value={due} onChange={(e) => setDue(e.target.value)} /></Field>
      <Field label={t("Note (conditions, modalités)")}><input className={inputCls} style={inputStyle} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
      <div className="rounded-xl p-3 mb-3 text-sm" style={{ background: C.green + "12", color: C.ink }}>
        <div className="flex justify-between"><span>HT</span><b>{fmt(tot.ht)} {cfg.cur}</b></div>
        {Number(tva) > 0 && <div className="flex justify-between"><span>TVA {tva} %</span><b>{fmt(tot.tva)} {cfg.cur}</b></div>}
        <div className="flex justify-between text-base mt-1"><span className="font-bold">TTC</span><b style={{ color: C.green }}>{fmt(tot.ttc)} {cfg.cur}</b></div>
      </div>
      <Btn full disabled={!ok} onClick={() => { onSave({ ...(item || {}), type, clientId, client: client.trim(), clientPhone: phone.trim(), lines: lines.filter((l) => l.desc.trim() && l.qty > 0), tva, due, note: note.trim() }); onClose(); }}>{t("Enregistrer")}</Btn>
    </Sheet>
  );
}

function DocView({ d, api, type }) {
  const { cfg, regs } = d; const cur = cfg.cur;
  const list = regs[type] || [];
  const [f, setF] = useState("all");
  const shown = list.filter((x) => f === "all" || x.status === f);
  const sum = shown.reduce((s, x) => s + docTotals(x).ttc, 0);
  return (
    <div>
      <PageHead title={type === "devis" ? t("Devis") : t("Factures clients")} sub={`${shown.length} · ${fmt(sum)} ${cur}`} action={<Btn small onClick={() => api.open({ k: "doc", type })}><Plus size={16} /> {t("Nouveau")}</Btn>} />
      <div className="px-4">
        <div className="flex flex-wrap gap-2 mb-3"><Chip on={f === "all"} onClick={() => setF("all")}>{t("Tous")}</Chip>{DOC_STATUS[type].map((s) => <Chip key={s} on={f === s} color={statusColor(s)} onClick={() => setF(s)}>{t(s)}</Chip>)}</div>
        <div className="space-y-2">
          {shown.map((x) => (
            <button key={x.id} onClick={() => api.open({ k: "docview", id: x.id, type })} className="w-full rounded-2xl p-4 flex items-center gap-3" style={{ ...cardStyle }}>
              <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: statusColor(x.status) + "18", color: statusColor(x.status) }}><FileText size={20} /></span>
              <div className="flex-1 min-w-0"><p className="font-semibold truncate" style={{ color: C.ink }}>{x.no} · {x.client}</p><p className="text-xs" style={{ color: C.muted }}>{relDay(x.date)}</p></div>
              <div className="text-end"><b style={{ color: C.ink }}>{fmt(docTotals(x).ttc)} {cur}</b><p className="text-xs font-bold" style={{ color: statusColor(x.status) }}>{t(x.status)}</p></div>
            </button>
          ))}
          {!shown.length && (
            <div className="rounded-2xl p-6 text-center" style={cardStyle}>
              <p className="text-3xl mb-2">🧾</p><p className="text-sm mb-3" style={{ color: C.muted }}>{type === "devis" ? t("Créez un devis pour proposer vos prix à un client.") : t("Créez votre première facture : elle sera imprimable et suivie en comptabilité.")}</p>
              <Btn full onClick={() => api.open({ k: "doc", type })}><Plus size={18} /> {type === "devis" ? t("Nouveau devis") : t("Nouvelle facture")}</Btn>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DocPreview({ doc, cfg, accts, onClose, api }) {
  const [method, setMethod] = useState(accts[0].name);
  const [copied, setCopied] = useState(false);
  const html = docHtml(doc, cfg); const tot = docTotals(doc);
  const url = useMemo(() => { try { return URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" })); } catch (e) { return ""; } }, [html]);
  const text = docText(doc, cfg);
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch (e) { /* ignoré */ } };
  const isF = doc.type === "facture";
  return (
    <Sheet title={`${t(isF ? "Facture" : "Devis")} ${doc.no}`} onClose={onClose}>
      <div className="rounded-2xl p-4 mb-3" style={{ border: `2px dashed ${C.line}`, background: "#FFFDF8" }}>
        <div className="flex justify-between gap-2"><div><p className="font-extrabold" style={{ color: C.ink }}>{cfg.biz}</p><p className="text-xs" style={{ color: C.muted }}>{doc.client}{doc.clientPhone ? ` · ${doc.clientPhone}` : ""}</p></div>
          <span className="text-xs font-bold px-2 py-1 rounded-full h-fit" style={{ background: statusColor(doc.status) + "22", color: statusColor(doc.status) }}>{t(doc.status)}</span></div>
        <div className="mt-3 space-y-1">{doc.lines.map((l, i) => <div key={i} className="flex justify-between text-sm gap-2" style={{ color: C.ink }}><span>{l.desc} × {l.qty}</span><b>{fmt(l.qty * l.price)}</b></div>)}</div>
        <div className="mt-3 pt-3 border-t text-sm" style={{ borderColor: C.line, color: C.ink }}>
          {Number(doc.tva) > 0 && <div className="flex justify-between"><span>HT</span><span>{fmt(tot.ht)}</span></div>}
          {Number(doc.tva) > 0 && <div className="flex justify-between"><span>TVA {doc.tva} %</span><span>{fmt(tot.tva)}</span></div>}
          <div className="flex justify-between mt-1"><b>{t("Total")}</b><b className="text-xl" style={{ color: C.green }}>{fmt(tot.ttc)} {cfg.cur}</b></div>
        </div>
        <p className="text-xs italic mt-2" style={{ color: C.muted }}>{enLettres(tot.ttc)} {cfg.cur}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <Btn onClick={() => { if (!printHtml(html)) api.notify(t("Impression indisponible : utilisez Télécharger.")); }}><Printer size={18} /> {t("Imprimer")}</Btn>
        {url ? <a href={url} download={`${doc.no}.html`} className="px-4 py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2" style={{ background: C.green + "18", color: C.green }}><Download size={18} /> {t("Télécharger")}</a> : <div />}
        <a href={waLink(text, doc.clientPhone)} target="_blank" rel="noreferrer" className="px-4 py-3 rounded-xl font-semibold text-center text-white" style={{ background: "#25A244" }}>WhatsApp</a>
        <Btn ghost onClick={copy}>{copied ? t("Copié ✓") : t("Copier")}</Btn>
      </div>
      <div className="rounded-2xl p-3" style={{ background: C.bg }}>
        {!isF && (
          <div className="grid grid-cols-2 gap-2">
            {doc.status === "Brouillon" && <Btn small ghost onClick={() => { api.docStatus(doc, "Envoyé"); onClose(); }}>{t("Marquer envoyé")}</Btn>}
            {(doc.status === "Envoyé" || doc.status === "Brouillon") && <Btn small ghost color={C.green} onClick={() => { api.docStatus(doc, "Accepté"); onClose(); }}>{t("Accepté")}</Btn>}
            {(doc.status === "Envoyé" || doc.status === "Brouillon") && <Btn small ghost color={C.red} onClick={() => { api.docStatus(doc, "Refusé"); onClose(); }}>{t("Refusé")}</Btn>}
            {!doc.invoiceNo ? <Btn small onClick={() => { api.docToInvoice(doc); onClose(); }}>{t("Transformer en facture")}</Btn> : <p className="text-xs self-center" style={{ color: C.muted }}>{t("Facture")} {doc.invoiceNo}</p>}
          </div>
        )}
        {isF && doc.status === "Brouillon" && (
          <>
            <p className="text-sm font-bold mb-2" style={{ color: C.ink }}>{t("Émettre la facture")}</p>
            <span className="block text-xs mb-1" style={{ color: C.muted }}>{t("Payée tout de suite par")}</span>
            <div className="flex flex-wrap gap-2 mb-3">{accts.map((a) => <Chip key={a.id} on={method === a.name} onClick={() => setMethod(a.name)}>{t(a.name)}</Chip>)}</div>
            <div className="grid grid-cols-2 gap-2">
              <Btn small color={C.green} onClick={() => { api.docIssue(doc, "paid", method); onClose(); }}>{t("Payée maintenant")}</Btn>
              <Btn small color="#B9710C" onClick={() => { api.docIssue(doc, "credit"); onClose(); }}>{t("À encaisser plus tard")}</Btn>
            </div>
          </>
        )}
        {isF && doc.status === "À encaisser" && (
          <>
            <span className="block text-xs mb-1" style={{ color: C.muted }}>{t("Encaissée par")}</span>
            <div className="flex flex-wrap gap-2 mb-3">{accts.map((a) => <Chip key={a.id} on={method === a.name} onClick={() => setMethod(a.name)}>{t(a.name)}</Chip>)}</div>
            <Btn small full onClick={() => { api.docPay(doc, method); onClose(); }}>{t("Encaisser cette facture")}</Btn>
          </>
        )}
        <div className="flex gap-2 mt-3">
          {(doc.status === "Brouillon" || (!isF && doc.status !== "Accepté")) && <Btn small ghost color={C.ink} onClick={() => { onClose(); api.open({ k: "doc", type: doc.type, item: doc }); }}><Pencil size={15} /> {t("Modifier")}</Btn>}
          {doc.status === "Brouillon" && <Btn small ghost color={C.red} onClick={() => { api.docDelete(doc); onClose(); }}><Trash2 size={15} /></Btn>}
        </div>
      </div>
    </Sheet>
  );
}

/* ───────────── Comptabilité OHADA ───────────── */
function ManualEntrySheet({ cur, onClose, onSave }) {
  const [date, setDate] = useState(today()); const [lib, setLib] = useState(""); const [dr, setDr] = useState("601"); const [cr, setCr] = useState("571"); const [amt, setAmt] = useState("");
  const ok = lib.trim() && /^\d{2,6}$/.test(dr) && /^\d{2,6}$/.test(cr) && dr !== cr && num(amt);
  return (
    <Sheet title={t("Écriture manuelle")} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Pour les opérations que Kassa ne génère pas seule (amortissement, régularisation…). Chaque écriture est équilibrée : débit = crédit.")}</p>
      <Field label={t("Date")}><input type="date" className={inputCls} style={inputStyle} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
      <Field label={t("Libellé")}><input className={inputCls} style={inputStyle} value={lib} onChange={(e) => setLib(e.target.value)} /></Field>
      <datalist id="ohada-codes">{Object.entries(OHADA).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</datalist>
      <div className="grid grid-cols-2 gap-3">
        <Field label={t("Compte débité")}><input dir="ltr" list="ohada-codes" className={inputCls} style={inputStyle} inputMode="numeric" value={dr} onChange={(e) => setDr(e.target.value.replace(/\D/g, "").slice(0, 6))} /></Field>
        <Field label={t("Compte crédité")}><input dir="ltr" list="ohada-codes" className={inputCls} style={inputStyle} inputMode="numeric" value={cr} onChange={(e) => setCr(e.target.value.replace(/\D/g, "").slice(0, 6))} /></Field>
      </div>
      <p className="text-xs mb-2" style={{ color: C.muted }}>{OHADA[dr] || ""}{OHADA[dr] && OHADA[cr] ? "  →  " : ""}{OHADA[cr] || ""}</p>
      <Field label={`${t("Montant")} (${cur})`}><input className={inputCls + " text-xl font-bold"} style={inputStyle} inputMode="numeric" value={amt} onChange={(e) => setAmt(e.target.value.replace(/\D/g, ""))} /></Field>
      <Btn full disabled={!ok} onClick={() => { onSave({ date, lib: lib.trim(), j: "OD", l: [[dr, num(amt), 0], [cr, 0, num(amt)]] }); onClose(); }}>{t("Enregistrer l'écriture")}</Btn>
    </Sheet>
  );
}

function Compta({ d, api }) {
  const { cfg, accts } = d; const cur = cfg.cur;
  const [tab, setTab] = useState("journal"); const [per, setPer] = useState("all");
  const all = useMemo(() => buildJournal(d), [d.txs, d.sales, d.moves, d.regs.led, d.accts, d.cfg.opening, d.cfg.kind]);
  const yr = today().slice(0, 4); const mk = today().slice(0, 7);
  const J = per === "all" ? all : all.filter((e) => e.date.startsWith(per === "year" ? yr : mk));
  const tb = trialBalance(J); const tbAll = trialBalance(all);
  const sum = (rows, pre, side) => rows.filter((r) => r.acc.startsWith(pre)).reduce((s, r) => s + (side === "cr" ? r.cr - r.dr : r.dr - r.cr), 0);
  const prod = sum(tb, "7", "cr"); const chg = sum(tb, "6", "dr"); const res = prod - chg;
  const totDr = tb.reduce((s, r) => s + r.dr, 0); const totCr = tb.reduce((s, r) => s + r.cr, 0);
  const solde = (r) => r.dr - r.cr;
  const resAll = sum(tbAll, "7", "cr") - sum(tbAll, "6", "dr");
  const ex = (acc, side) => { const r = tbAll.find((x) => x.acc === acc); return r ? (side === "cr" ? r.cr - r.dr : r.dr - r.cr) : 0; };
  const codes = [...new Set(accts.map((a) => a.code))];
  const actif = [["Clients", ex("411", "dr")], ...codes.map((c) => [`Trésorerie – ${accts.filter((a) => a.code === c).map((a) => a.name).join(" / ")}`, ex(c, "dr")])].filter((x) => x[1] !== 0);
  const passif = [["Capital et apports", ex("101", "cr")], ["Compte de l'exploitant", -ex("108", "dr")], ["Emprunts", ex("162", "cr")], ["Fournisseurs", ex("401", "cr")], ["TVA à reverser", ex("443", "cr")], ["Résultat de la période", resAll]].filter((x) => x[1] !== 0);
  const tA = actif.reduce((s, x) => s + x[1], 0); const tP = passif.reduce((s, x) => s + x[1], 0);
  const csv = () => {
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [["Date", "Journal", "Libellé", "Compte", "Intitulé", "Débit", "Crédit"].map(q).join(",")];
    J.forEach((e) => e.l.forEach(([acc, dr, cr]) => rows.push([e.date, e.j, e.lib, acc, acctLabel(acc, accts), dr, cr].map(q).join(","))));
    api.open({ k: "export", name: "journal-ohada.csv", csv: rows.join("\n") });
  };
  const Row = ({ a, b, bold, color }) => <div className="flex justify-between py-2 border-b last:border-0 text-sm gap-2" style={{ borderColor: C.line, color: color || C.ink, fontWeight: bold ? 800 : 500 }}><span>{a}</span><span dir="ltr">{b}</span></div>;
  return (
    <div>
      <PageHead title={t("Comptabilité OHADA")} sub={t("Générée automatiquement depuis vos opérations")} action={<Btn small ghost onClick={csv}><Download size={16} /> CSV</Btn>} />
      <div className="px-4">
        <div className="flex flex-wrap gap-2 mb-2">{[["journal", "Journal"], ["balance", "Balance"], ["resultat", "Résultat"], ["bilan", "Bilan"]].map(([k, l]) => <Chip key={k} on={tab === k} onClick={() => setTab(k)}>{t(l)}</Chip>)}</div>
        {tab !== "bilan" && <div className="flex flex-wrap gap-2 mb-3">{[["all", "Tout"], ["year", "Cette année"], ["month", "Ce mois"]].map(([k, l]) => <Chip key={k} color={C.blue} on={per === k} onClick={() => setPer(k)}>{t(l)}</Chip>)}</div>}
        {tab === "journal" && (
          <>
            <Btn small ghost onClick={() => api.open({ k: "manual" })}><Plus size={16} /> {t("Écriture manuelle")}</Btn>
            <div className="space-y-2 mt-3">
              {[...J].reverse().slice(0, 80).map((e) => (
                <div key={e.id} className="rounded-2xl p-3" style={cardStyle}>
                  <div className="flex justify-between text-xs mb-1" style={{ color: C.muted }}><span>{dstr(e.date, { day: "numeric", month: "short", year: "numeric" })}</span><span className="font-bold">{e.j}</span></div>
                  <p className="text-sm font-semibold mb-1" style={{ color: C.ink }}>{e.lib}</p>
                  {e.l.map(([acc, dr, cr], i) => (
                    <div key={i} className="flex justify-between text-xs py-0.5" style={{ color: C.ink, paddingInlineStart: cr ? 18 : 0 }}><span>{acc} · {t(acctLabel(acc, accts))}</span><span dir="ltr" style={{ color: dr ? C.green : C.red }}>{fmt(dr || cr)}</span></div>
                  ))}
                </div>
              ))}
              {!J.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucune écriture : elles apparaissent dès votre première vente ou dépense.")}</p>}
            </div>
          </>
        )}
        {tab === "balance" && (
          <div className="rounded-2xl px-3 overflow-x-auto" style={cardStyle}>
            <div className="grid text-xs font-bold py-2" style={{ gridTemplateColumns: "1fr 70px 70px 80px", color: C.muted }}><span>{t("Compte")}</span><span className="text-end">{t("Débit")}</span><span className="text-end">{t("Crédit")}</span><span className="text-end">{t("Solde")}</span></div>
            {tb.map((r) => (
              <div key={r.acc} className="grid text-xs py-2 border-t" style={{ gridTemplateColumns: "1fr 70px 70px 80px", borderColor: C.line, color: C.ink }}>
                <span className="truncate">{r.acc} {t(acctLabel(r.acc, accts))}</span><span className="text-end" dir="ltr">{fmt(r.dr)}</span><span className="text-end" dir="ltr">{fmt(r.cr)}</span><b className="text-end" dir="ltr" style={{ color: solde(r) >= 0 ? C.green : C.red }}>{fmt(Math.abs(solde(r)))}{solde(r) >= 0 ? " D" : " C"}</b>
              </div>
            ))}
            <div className="grid text-xs py-2 border-t font-extrabold" style={{ gridTemplateColumns: "1fr 70px 70px 80px", borderColor: C.line, color: C.ink }}><span>{t("Total")}</span><span className="text-end" dir="ltr">{fmt(totDr)}</span><span className="text-end" dir="ltr">{fmt(totCr)}</span><span /></div>
            {!tb.length && <p className="text-sm text-center py-6" style={{ color: C.muted }}>{t("Rien à afficher pour cette période.")}</p>}
          </div>
        )}
        {tab === "resultat" && (
          <div className="rounded-2xl px-4" style={cardStyle}>
            <p className="font-bold pt-3" style={{ color: C.green }}>{t("Produits (classe 7)")}</p>
            {tb.filter((r) => r.acc.startsWith("7")).map((r) => <Row key={r.acc} a={`${r.acc} ${t(acctLabel(r.acc, accts))}`} b={fmt(r.cr - r.dr)} />)}
            <Row a={t("Total produits")} b={`${fmt(prod)} ${cur}`} bold />
            <p className="font-bold pt-3" style={{ color: C.red }}>{t("Charges (classe 6)")}</p>
            {tb.filter((r) => r.acc.startsWith("6")).map((r) => <Row key={r.acc} a={`${r.acc} ${t(acctLabel(r.acc, accts))}`} b={fmt(r.dr - r.cr)} />)}
            <Row a={t("Total charges")} b={`${fmt(chg)} ${cur}`} bold />
            <div className="my-3 rounded-xl p-3 flex justify-between" style={{ background: (res >= 0 ? C.green : C.red) + "15" }}><b style={{ color: C.ink }}>{res >= 0 ? t("Bénéfice") : t("Perte")}</b><b className="text-xl" style={{ color: res >= 0 ? C.green : C.red }} dir="ltr">{fmt(res)} {cur}</b></div>
          </div>
        )}
        {tab === "bilan" && (
          <div className="grid gap-3">
            <div className="rounded-2xl px-4" style={cardStyle}>
              <p className="font-bold pt-3" style={{ color: C.ink }}>{t("Actif (ce que vous possédez)")}</p>
              {actif.map(([a, b]) => <Row key={a} a={t(a)} b={fmt(b)} />)}
              <Row a={t("Total actif")} b={`${fmt(tA)} ${cur}`} bold />
            </div>
            <div className="rounded-2xl px-4" style={cardStyle}>
              <p className="font-bold pt-3" style={{ color: C.ink }}>{t("Passif (ce que vous devez et vos capitaux)")}</p>
              {passif.map(([a, b]) => <Row key={a} a={t(a)} b={fmt(b)} />)}
              <Row a={t("Total passif")} b={`${fmt(tP)} ${cur}`} bold />
            </div>
          </div>
        )}
        <p className="text-xs mt-4" style={{ color: C.muted }}>{t("Plan comptable simplifié inspiré du SYSCOHADA révisé. Le stock n'est pas valorisé. Faites valider vos états par un expert-comptable agréé avant toute déclaration.")}</p>
      </div>
    </div>
  );
}

/* ───────────── Registres génériques (achats, RH) ───────────── */
const supName = (d, id) => (d.suppliers.find((x) => x.id === id) || {}).name || "—";
const prodName = (d, id) => (d.products.find((x) => x.id === id) || {}).name || "—";
const empName = (d, id) => (d.employees.find((x) => x.id === id) || {}).name || "—";
const daysIn = (a, b) => Math.max(1, daysBetween(a, b || a) + 1);
const monthOverlap = (from, to, mk) => {
  const ms = `${mk}-01`; const last = new Date(Number(mk.slice(0, 4)), Number(mk.slice(5, 7)), 0).getDate(); const me = `${mk}-${pad(last)}`;
  const a = from > ms ? from : ms; const b = (to || from) < me ? (to || from) : me;
  return b >= a ? daysBetween(a, b) + 1 : 0;
};
function netPay(d, e, mk) {
  const days = (d.regs.absences || []).filter((x) => x.empId === e.id && x.type === "Absence injustifiée").reduce((s, x) => s + monthOverlap(x.from, x.to, mk), 0);
  const cut = Math.min(e.salary, Math.round((e.salary / 30) * days));
  return { days, cut, net: e.salary - cut };
}
const contractState = (it) => { const left = daysBetween(today(), it.end || today()); return !it.end ? "Actif" : left < 0 ? "Expiré" : left <= 30 ? "Bientôt fin" : "Actif"; };
const absState = (it) => { const td = today(); return td < it.from ? "À venir" : td > (it.to || it.from) ? "Terminée" : "En cours"; };
const stColor = (s) => ({ "Reçu": C.green, "Payée": C.green, "Actif": C.green, "Terminée": C.green, "Envoyé": C.blue, "Commandé": C.blue, "En cours": C.blue, "À venir": C.blue, "Non payée": "#B9710C", "À envoyer": "#B9710C", "À commander": "#B9710C", "Bientôt fin": "#B9710C", "Expiré": C.red }[s] || C.muted);

const REG = {
  commandes: {
    key: "commandes", title: "Commandes", sub: "Ce que vous devez acheter", icon: ClipboardList, empty: "Notez ici ce que vous devez commander à vos fournisseurs.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier" }, { k: "pid", l: "Produit", t: "product", req: true }, { k: "qty", l: "Quantité", t: "num", req: true },
      { k: "cost", l: "Prix d'achat estimé (par unité)", t: "num" }, { k: "date", l: "Date", t: "date" }, { k: "status", l: "Statut", t: "select", opts: ["À commander", "Commandé", "Reçu"] },
    ],
    row: (it, d) => `${prodName(d, it.pid)} × ${it.qty}`, rowSub: (it, d) => `${supName(d, it.supplierId)} · ${relDay(it.date)}`, amt: (it) => (it.qty || 0) * (it.cost || 0), st: (it) => it.status,
    actions: [{ l: "Créer le bon de commande", show: (it) => it.status === "À commander", run: (it, api) => api.cmdToBc(it) }],
  },
  bc: {
    key: "bc", prefix: "BC", title: "Bons de commande", sub: "Commandes officielles envoyées aux fournisseurs", icon: ClipboardList, empty: "Aucun bon de commande. Créez-en un depuis une commande ou directement ici.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier", req: true }, { k: "pid", l: "Produit", t: "product", req: true }, { k: "qty", l: "Quantité", t: "num", req: true },
      { k: "cost", l: "Prix d'achat (par unité)", t: "num", req: true }, { k: "date", l: "Date", t: "date" }, { k: "status", l: "Statut", t: "select", opts: ["À envoyer", "Envoyé", "Reçu"] },
    ],
    row: (it, d) => `${it.no} · ${prodName(d, it.pid)} × ${it.qty}`, rowSub: (it, d) => `${supName(d, it.supplierId)} · ${relDay(it.date)}`, amt: (it) => (it.qty || 0) * (it.cost || 0), st: (it) => it.status,
    actions: [
      { l: "Marquer envoyé", show: (it) => it.status === "À envoyer", run: (it, api) => api.regUpdate("bc", { ...it, status: "Envoyé" }) },
      { l: "Réceptionner (entrer en stock)", show: (it) => it.status !== "Reçu", run: (it, api) => api.receiveBc(it) },
      { l: "Envoyer par WhatsApp", href: (it, d) => waLink(t("Bonjour, bon de commande {no} : {p} × {q}. Merci de confirmer la livraison.", { no: it.no, p: prodName(d, it.pid), q: it.qty }), (d.suppliers.find((x) => x.id === it.supplierId) || {}).phone) },
    ],
  },
  rec: {
    key: "rec", prefix: "BR", title: "Réceptions", sub: "Marchandises reçues", icon: PackageCheck, empty: "Aucune réception. Elles s'ajoutent quand vous réceptionnez un bon de commande.", effectNote: "Le stock augmente à l'enregistrement.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier" }, { k: "pid", l: "Produit", t: "product", req: true }, { k: "qty", l: "Quantité reçue", t: "num", req: true },
      { k: "date", l: "Date", t: "date" }, { k: "ref", l: "N° du bon de livraison", t: "text" },
    ],
    row: (it, d) => `${it.no || "BR"} · ${prodName(d, it.pid)} × ${it.qty}`, rowSub: (it, d) => `${supName(d, it.supplierId)} · ${relDay(it.date)}${it.ref ? ` · ${it.ref}` : ""}`,
    onCreate: (it, api) => api.stockAdd(it.pid, it.qty),
  },
  ff: {
    key: "ff", prefix: "FF", title: "Factures fournisseurs", sub: "Ce que vos fournisseurs vous facturent", icon: Receipt, empty: "Aucune facture fournisseur enregistrée.", effectNote: "Non payée : la dette du fournisseur augmente. Payée : une sortie d'argent est créée.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier", req: true }, { k: "ref", l: "N° de la facture du fournisseur", t: "text" }, { k: "amount", l: "Montant total", t: "num", req: true },
      { k: "date", l: "Date", t: "date" }, { k: "due", l: "Échéance", t: "date" }, { k: "status", l: "Statut", t: "select", opts: ["Non payée", "Payée"] },
    ],
    row: (it, d) => `${it.no} · ${supName(d, it.supplierId)}`, rowSub: (it) => `${it.ref ? it.ref + " · " : ""}${relDay(it.date)}`, amt: (it) => it.amount, st: (it) => it.status,
    onCreate: (it, api, d) => {
      const s = d.suppliers.find((x) => x.id === it.supplierId); if (!s) return;
      if (it.status === "Non payée") api.addDebt(s, it.amount); else api.pushTx({ type: "out", amount: it.amount, label: it.ref || it.no, cat: "Achat fournisseur", method: "Espèces" });
    },
    actions: [{ l: "Payer cette facture", show: (it) => it.status === "Non payée", run: (it, api) => api.payFf(it) }],
  },
  rf: {
    key: "rf", prefix: "RF", title: "Retours fournisseurs", sub: "Marchandises renvoyées", icon: Undo2, empty: "Aucun retour. Enregistrez ici un produit renvoyé à un fournisseur.", effectNote: "Le stock diminue et la dette du fournisseur baisse du montant de l'avoir.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier", req: true }, { k: "pid", l: "Produit", t: "product", req: true }, { k: "qty", l: "Quantité renvoyée", t: "num", req: true },
      { k: "amount", l: "Montant de l'avoir", t: "num" }, { k: "date", l: "Date", t: "date" }, { k: "reason", l: "Motif", t: "text" },
    ],
    row: (it, d) => `${it.no} · ${prodName(d, it.pid)} × ${it.qty}`, rowSub: (it, d) => `${supName(d, it.supplierId)} · ${relDay(it.date)}${it.reason ? ` · ${it.reason}` : ""}`, amt: (it) => it.amount,
    onCreate: (it, api, d) => { api.stockAdd(it.pid, -it.qty); const s = d.suppliers.find((x) => x.id === it.supplierId); if (s && it.amount) api.reduceDebt(s, it.amount); },
  },
  contrats: {
    key: "contrats", prefix: "CT", title: "Contrats", sub: "Accords avec vos fournisseurs", icon: FileSignature, empty: "Aucun contrat. Gardez ici vos accords et leurs dates de fin.",
    fields: [
      { k: "supplierId", l: "Fournisseur", t: "supplier" }, { k: "title", l: "Objet du contrat", t: "text", req: true }, { k: "start", l: "Début", t: "date" },
      { k: "end", l: "Fin", t: "date" }, { k: "amount", l: "Montant (facultatif)", t: "num" }, { k: "note", l: "Remarques", t: "text" },
    ],
    row: (it) => `${it.no} · ${it.title}`, rowSub: (it, d) => `${supName(d, it.supplierId)}${it.end ? ` · ${t("jusqu'au")} ${dstr(it.end, { day: "numeric", month: "short", year: "numeric" })}` : ""}`, amt: (it) => it.amount, st: (it) => contractState(it),
  },
  temps: {
    key: "temps", title: "Temps de travail", sub: "Heures travaillées par salarié", icon: Clock, empty: "Notez les heures de vos salariés pour suivre leur temps de travail.",
    fields: [{ k: "empId", l: "Salarié", t: "employee", req: true }, { k: "date", l: "Date", t: "date" }, { k: "hours", l: "Heures travaillées", t: "dec", req: true }, { k: "note", l: "Note", t: "text" }],
    row: (it, d) => `${empName(d, it.empId)} · ${it.hours} h`, rowSub: (it) => `${relDay(it.date)}${it.note ? ` · ${it.note}` : ""}`,
    summary: (list, d) => {
      const mk = today().slice(0, 7); const m = {};
      list.filter((x) => x.date.slice(0, 7) === mk).forEach((x) => { m[x.empId] = (m[x.empId] || 0) + x.hours; });
      const rows = Object.entries(m);
      return rows.length ? <div className="rounded-2xl p-4 mb-3" style={cardStyle}><p className="font-bold mb-2" style={{ color: C.ink }}>{t("Ce mois-ci")}</p>{rows.map(([id, h]) => <div key={id} className="flex justify-between text-sm py-1" style={{ color: C.ink }}><span>{empName(d, id)}</span><b>{h} h</b></div>)}</div> : null;
    },
  },
  absences: {
    key: "absences", title: "Absences", sub: "Congés, maladies et absences", icon: UserX, empty: "Aucune absence enregistrée.", effectNote: "Une « absence injustifiée » réduit le salaire net dans Paiements du personnel.",
    fields: [
      { k: "empId", l: "Salarié", t: "employee", req: true }, { k: "type", l: "Type", t: "select", opts: ["Congé payé", "Maladie", "Absence injustifiée", "Autre"] },
      { k: "from", l: "Du", t: "date" }, { k: "to", l: "Au", t: "date" }, { k: "note", l: "Note", t: "text" },
    ],
    row: (it, d) => `${empName(d, it.empId)} · ${t(it.type)}`, rowSub: (it) => `${dstr(it.from, { day: "numeric", month: "short" })} → ${dstr(it.to || it.from, { day: "numeric", month: "short" })} (${daysIn(it.from, it.to)} ${t("j")})`, st: (it) => absState(it),
  },
};

function RegSheet({ spec, item, d, api, onClose }) {
  const init = {};
  spec.fields.forEach((f) => { init[f.k] = item ? (item[f.k] ?? "") : f.t === "date" ? today() : f.t === "select" ? f.opts[0] : ""; });
  const [v, setV] = useState(init);
  const up = (k, x) => setV((a) => ({ ...a, [k]: x }));
  const missing = spec.fields.some((f) => f.req && (f.t === "num" || f.t === "dec" ? !Number(v[f.k]) : !String(v[f.k] || "").trim()));
  const sel = (f) => {
    const opts = f.t === "supplier" ? d.suppliers.map((s) => [s.id, s.name]) : f.t === "product" ? d.products.map((p) => [p.id, p.name]) : d.employees.map((e) => [e.id, e.name]);
    return (
      <select className={inputCls} style={inputStyle} value={v[f.k]} onChange={(e) => up(f.k, e.target.value)}>
        <option value="">{opts.length ? t("Choisir…") : t("Aucun enregistré pour le moment")}</option>{opts.map(([id, n]) => <option key={id} value={id}>{n}</option>)}
      </select>
    );
  };
  const save = () => {
    const out = { ...(item || {}), ...v };
    spec.fields.forEach((f) => { if (f.t === "num") out[f.k] = num(v[f.k]); if (f.t === "dec") out[f.k] = Math.max(0, parseFloat(String(v[f.k]).replace(",", ".")) || 0); });
    api.regSave(spec.key, out, !item); onClose();
  };
  return (
    <Sheet title={`${t(spec.title)} · ${item ? t("Modifier") : t("Nouveau")}`} onClose={onClose}>
      {item && (spec.actions || []).filter((a) => !a.show || a.show(item)).length > 0 && (
        <div className="grid grid-cols-1 gap-2 mb-4 p-3 rounded-2xl" style={{ background: C.bg }}>
          {spec.actions.filter((a) => !a.show || a.show(item)).map((a) => a.href
            ? <a key={a.l} href={a.href(item, d)} target="_blank" rel="noreferrer" className="px-4 py-3 rounded-xl font-semibold text-center text-white" style={{ background: "#25A244" }}>{t(a.l)}</a>
            : <Btn key={a.l} onClick={() => { a.run(item, api, d); onClose(); }}>{t(a.l)}</Btn>)}
        </div>
      )}
      {spec.fields.map((f) => (
        <Field key={f.k} label={`${t(f.l)}${f.req ? " *" : ""}`}>
          {f.t === "supplier" || f.t === "product" || f.t === "employee" ? sel(f)
            : f.t === "select" ? <select className={inputCls} style={inputStyle} value={v[f.k]} onChange={(e) => up(f.k, e.target.value)}>{f.opts.map((o) => <option key={o} value={o}>{t(o)}</option>)}</select>
            : f.t === "date" ? <input type="date" className={inputCls} style={inputStyle} value={v[f.k]} onChange={(e) => up(f.k, e.target.value)} />
            : f.t === "num" ? <input className={inputCls} style={inputStyle} inputMode="numeric" value={v[f.k] === "" ? "" : String(v[f.k])} onChange={(e) => up(f.k, e.target.value.replace(/\D/g, ""))} />
            : f.t === "dec" ? <input className={inputCls} style={inputStyle} inputMode="decimal" value={v[f.k] === "" ? "" : String(v[f.k])} onChange={(e) => up(f.k, e.target.value.replace(/[^\d.,]/g, ""))} />
            : <input className={inputCls} style={inputStyle} value={v[f.k]} onChange={(e) => up(f.k, e.target.value)} />}
        </Field>
      ))}
      {spec.effectNote && !item && <p className="text-xs mb-3" style={{ color: C.muted }}>{t(spec.effectNote)}</p>}
      <div className="flex gap-2">
        {item && <Btn color={C.red} ghost onClick={() => { api.regDel(spec.key, item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={missing} onClick={save}>{t("Enregistrer")}</Btn>
      </div>
    </Sheet>
  );
}

function RegView({ spec, d, api }) {
  const list = d.regs[spec.key] || []; const cur = d.cfg.cur; const I = spec.icon;
  return (
    <div>
      <PageHead title={t(spec.title)} sub={t(spec.sub)} action={<Btn small onClick={() => api.open({ k: "reg", spec: spec.key })}><Plus size={16} /> {t("Nouveau")}</Btn>} />
      <div className="px-4">
        {spec.summary && spec.summary(list, d)}
        <div className="space-y-2">
          {list.map((it) => {
            const st = spec.st ? spec.st(it) : null; const a = spec.amt ? spec.amt(it) : 0;
            return (
              <button key={it.id} onClick={() => api.open({ k: "reg", spec: spec.key, item: it })} className="w-full rounded-2xl p-4 flex items-center gap-3" style={cardStyle}>
                <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: (st ? stColor(st) : C.green) + "18", color: st ? stColor(st) : C.green }}><I size={20} /></span>
                <div className="flex-1 min-w-0"><p className="font-semibold truncate" style={{ color: C.ink }}>{spec.row(it, d)}</p><p className="text-xs truncate" style={{ color: C.muted }}>{spec.rowSub(it, d)}</p></div>
                <div className="text-end shrink-0">{a ? <b className="text-sm" style={{ color: C.ink }}>{fmt(a)} {cur}</b> : null}{st && <p className="text-xs font-bold" style={{ color: stColor(st) }}>{t(st)}</p>}</div>
              </button>
            );
          })}
          {!list.length && (
            <div className="rounded-2xl p-6 text-center" style={cardStyle}>
              <p className="text-3xl mb-2">📋</p><p className="text-sm mb-3" style={{ color: C.muted }}>{t(spec.empty)}</p>
              <Btn full onClick={() => api.open({ k: "reg", spec: spec.key })}><Plus size={18} /> {t("Ajouter")}</Btn>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Stocks : dépôts, distribution, packs ───────────── */
const depotQty = (p, id) => (id === "main" ? Math.max(0, p.stock - Object.values(p.dep || {}).reduce((s, x) => s + x, 0)) : (p.dep || {})[id] || 0);
const depotsOf = (d) => [{ id: "main", name: "Dépôt principal", place: "" }, ...(d.regs.depots || [])];

function DepotSheet({ item, onClose, onSave, onDelete, empty }) {
  const [name, setName] = useState(item?.name || ""); const [place, setPlace] = useState(item?.place || "");
  return (
    <Sheet title={item ? t("Modifier le dépôt") : t("Nouveau dépôt")} onClose={onClose}>
      <Field label={t("Nom du dépôt")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Magasin Ebolowa, Entrepôt village" /></Field>
      <Field label={t("Lieu (facultatif)")}><input className={inputCls} style={inputStyle} value={place} onChange={(e) => setPlace(e.target.value)} /></Field>
      <div className="flex gap-2">
        {item && <Btn color={C.red} ghost disabled={!empty} onClick={() => { onDelete(item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={!name.trim()} onClick={() => { onSave({ id: item?.id || uid(), name: name.trim(), place: place.trim() }); onClose(); }}>{t("Enregistrer")}</Btn>
      </div>
      {item && !empty && <p className="text-xs mt-2" style={{ color: C.muted }}>{t("Videz ce dépôt (Distribution) avant de le supprimer.")}</p>}
    </Sheet>
  );
}

function DepotsView({ d, api }) {
  const { cfg, products } = d; const cur = cfg.cur;
  return (
    <div>
      <PageHead title={t("Dépôts")} sub={t("Où se trouve votre stock")} action={<Btn small onClick={() => api.open({ k: "depot" })}><Plus size={16} /> {t("Dépôt")}</Btn>} />
      <div className="px-4 space-y-3">
        {depotsOf(d).map((dp) => {
          const items = products.map((p) => ({ p, q: depotQty(p, dp.id) })).filter((x) => x.q > 0);
          const val = items.reduce((s, x) => s + x.q * x.p.price, 0);
          return (
            <div key={dp.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-center justify-between gap-2">
                <button className="flex items-center gap-3 min-w-0" style={START} onClick={() => dp.id !== "main" && api.open({ k: "depot", item: dp })}>
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.blue + "18", color: C.blue }}><Warehouse size={20} /></span>
                  <div className="min-w-0"><p className="font-bold truncate" style={{ color: C.ink }}>{t(dp.name)}</p><p className="text-xs" style={{ color: C.muted }}>{dp.place || (dp.id === "main" ? t("Stock reçu et vendu ici") : t("Sans lieu"))}</p></div>
                </button>
                <div className="text-end shrink-0"><b style={{ color: C.ink }}>{fmt(val)} {cur}</b><p className="text-xs" style={{ color: C.muted }}>{t("valeur du stock")}</p></div>
              </div>
              {items.length > 0 && <div className="mt-3 pt-3 border-t" style={{ borderColor: C.line }}>{items.map(({ p, q }) => <div key={p.id} className="flex justify-between text-sm py-1" style={{ color: C.ink }}><span>{p.name}</span><b>{q} {p.unit}</b></div>)}</div>}
              {!items.length && <p className="text-xs mt-2" style={{ color: C.muted }}>{t("Vide")}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DistView({ d, api }) {
  const { products } = d; const dps = depotsOf(d);
  const [pid, setPid] = useState(""); const [from, setFrom] = useState("main"); const [to, setTo] = useState(dps[1]?.id || "main"); const [qty, setQty] = useState(""); const [note, setNote] = useState("");
  const p = products.find((x) => x.id === pid); const avail = p ? depotQty(p, from) : 0;
  const bad = !p || from === to || !num(qty) || num(qty) > avail;
  const dn = (id) => t((dps.find((x) => x.id === id) || {}).name || "?");
  return (
    <div>
      <PageHead title={t("Distribution")} sub={t("Déplacez du stock d'un dépôt à un autre")} />
      <div className="px-4">
        {dps.length < 2 ? (
          <div className="rounded-2xl p-6 text-center" style={cardStyle}><p className="text-3xl mb-2">🏭</p><p className="text-sm mb-3" style={{ color: C.muted }}>{t("Créez d'abord un deuxième dépôt pour répartir votre stock.")}</p><Btn full onClick={() => api.open({ k: "depot" })}><Plus size={18} /> {t("Nouveau dépôt")}</Btn></div>
        ) : (
          <div className="rounded-2xl p-4" style={cardStyle}>
            <Field label={t("Produit")}><select className={inputCls} style={inputStyle} value={pid} onChange={(e) => setPid(e.target.value)}><option value="">{t("Choisir…")}</option>{products.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t("De")}><select className={inputCls} style={inputStyle} value={from} onChange={(e) => setFrom(e.target.value)}>{dps.map((x) => <option key={x.id} value={x.id}>{t(x.name)}</option>)}</select></Field>
              <Field label={t("Vers")}><select className={inputCls} style={inputStyle} value={to} onChange={(e) => setTo(e.target.value)}>{dps.map((x) => <option key={x.id} value={x.id}>{t(x.name)}</option>)}</select></Field>
            </div>
            <Field label={t("Quantité")}><input className={inputCls} style={inputStyle} inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value.replace(/\D/g, ""))} /></Field>
            <Field label={t("Note (facultatif)")}><input className={inputCls} style={inputStyle} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
            {p && <p className="text-xs mb-2" style={{ color: num(qty) > avail ? C.red : C.muted }}>{t("Disponible : {n}", { n: `${avail} ${p.unit}` })}</p>}
            <Btn full disabled={bad} onClick={() => { api.distribute({ pid, from, to, qty: num(qty), note: note.trim() }); setQty(""); setNote(""); }}><Send size={18} /> {t("Distribuer")}</Btn>
          </div>
        )}
        <p className="font-bold mt-5 mb-1" style={{ color: C.ink }}>{t("Historique")}</p>
        <div className="rounded-2xl px-4" style={cardStyle}>
          {(d.regs.dist || []).slice(0, 40).map((x) => (
            <div key={x.id} className="py-3 border-b last:border-0 flex justify-between gap-2" style={{ borderColor: C.line }}>
              <div><p className="text-sm font-semibold" style={{ color: C.ink }}>{prodName(d, x.pid)} × {x.qty}</p><p className="text-xs" style={{ color: C.muted }}>{dn(x.from)} → {dn(x.to)} · {relDay(x.date)}{x.note ? ` · ${x.note}` : ""}</p></div>
            </div>
          ))}
          {!(d.regs.dist || []).length && <p className="text-sm py-6 text-center" style={{ color: C.muted }}>{t("Aucune distribution pour le moment.")}</p>}
        </div>
      </div>
    </div>
  );
}

function PackSheet({ item, products, cur, onClose, onSave, onDelete }) {
  const [name, setName] = useState(item?.name || ""); const [price, setPrice] = useState(item ? String(item.price) : "");
  const [items, setItems] = useState(item?.items?.length ? item.items : [{ pid: "", qty: 1 }]);
  const upd = (i, k, v) => setItems((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const sumFull = items.reduce((s, x) => s + ((products.find((p) => p.id === x.pid) || {}).price || 0) * (x.qty || 0), 0);
  const ok = name.trim() && num(price) && items.some((x) => x.pid && x.qty > 0);
  return (
    <Sheet title={item ? t("Modifier le pack") : t("Nouveau pack")} onClose={onClose}>
      <Field label={t("Nom du pack")}><input className={inputCls} style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Pack famille" /></Field>
      <p className="text-sm font-bold mb-2" style={{ color: C.ink }}>{t("Contenu")}</p>
      {items.map((x, i) => (
        <div key={i} className="grid gap-2 mb-2 items-center" style={{ gridTemplateColumns: "1fr 80px 28px" }}>
          <select className={inputCls} style={inputStyle} value={x.pid} onChange={(e) => upd(i, "pid", e.target.value)}><option value="">{t("Produit…")}</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <input className={inputCls} style={inputStyle} inputMode="numeric" value={x.qty || ""} onChange={(e) => upd(i, "qty", num(e.target.value))} />
          {items.length > 1 ? <button onClick={() => setItems((a) => a.filter((_, j) => j !== i))}><Trash2 size={16} color={C.red} /></button> : <span />}
        </div>
      ))}
      <Btn small ghost onClick={() => setItems((a) => [...a, { pid: "", qty: 1 }])}><Plus size={16} /> {t("Ajouter un produit")}</Btn>
      <div className="mt-4"><Field label={`${t("Prix du pack")} (${cur})`}><input className={inputCls + " text-lg font-bold"} style={inputStyle} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ""))} /></Field></div>
      {sumFull > 0 && <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Prix si vendus séparément : {amt}", { amt: `${fmt(sumFull)} ${cur}` })}</p>}
      <div className="flex gap-2">
        {item && <Btn color={C.red} ghost onClick={() => { onDelete(item.id); onClose(); }}><Trash2 size={18} /></Btn>}
        <Btn full disabled={!ok} onClick={() => { onSave({ id: item?.id || uid(), name: name.trim(), price: num(price), items: items.filter((x) => x.pid && x.qty > 0) }); onClose(); }}>{t("Enregistrer")}</Btn>
      </div>
    </Sheet>
  );
}

const packStock = (pack, products) => Math.min(...pack.items.map((it) => { const p = products.find((x) => x.id === it.pid); return p ? Math.floor(p.stock / it.qty) : 0; }));
function PacksView({ d, api }) {
  const { cfg, products } = d; const packs = d.regs.packs || [];
  return (
    <div>
      <PageHead title={t("Packs")} sub={t("Vendez plusieurs produits ensemble")} action={<Btn small onClick={() => api.open({ k: "pack" })}><Plus size={16} /> {t("Pack")}</Btn>} />
      <div className="px-4 space-y-3">
        {packs.map((pk) => {
          const n = packStock(pk, products);
          return (
            <div key={pk.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-start justify-between gap-2">
                <button style={START} onClick={() => api.open({ k: "pack", item: pk })}>
                  <p className="font-bold" style={{ color: C.ink }}>{pk.name}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{pk.items.map((it) => `${it.qty} × ${prodName(d, it.pid)}`).join(" + ")}</p>
                </button>
                <b style={{ color: C.green }}>{fmt(pk.price)} {cfg.cur}</b>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: (n > 0 ? C.green : C.red) + "18", color: n > 0 ? C.green : C.red }}>{n > 0 ? `${n} ${t("disponible(s)")}` : t("Rupture")}</span>
                <Btn small disabled={n < 1} onClick={() => api.open({ k: "packsell", pack: pk })}>{t("Vendre")}</Btn>
              </div>
            </div>
          );
        })}
        {!packs.length && (
          <div className="rounded-2xl p-6 text-center" style={cardStyle}><p className="text-3xl mb-2">🎁</p><p className="text-sm mb-3" style={{ color: C.muted }}>{products.length ? t("Composez un pack avec vos produits : le stock de chaque produit baisse à la vente.") : t("Ajoutez d'abord des produits pour composer un pack.")}</p><Btn full disabled={!products.length} onClick={() => api.open({ k: "pack" })}><Plus size={18} /> {t("Créer un pack")}</Btn></div>
        )}
      </div>
    </div>
  );
}

function PackSellSheet({ pack, products, clients, cur, onClose, onSubmit }) {
  const max = packStock(pack, products);
  const [qty, setQty] = useState(1); const [method, setMethod] = useState(SALE_METHODS[0]); const [clientId, setClientId] = useState(""); const [client, setClient] = useState("");
  const credit = method === "À crédit"; const need = credit && !clientId && !client.trim();
  return (
    <Sheet title={`${t("Vendre")} – ${pack.name}`} onClose={onClose}>
      <Field label={t("Quantité")}>
        <div className="flex items-center gap-3"><Btn small ghost onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></Btn><b className="text-2xl w-12 text-center" style={{ color: C.ink }}>{qty}</b><Btn small ghost onClick={() => setQty(Math.min(max, qty + 1))}><Plus size={16} /></Btn><span className="text-xs" style={{ color: C.muted }}>max {max}</span></div>
      </Field>
      <span className="block text-sm font-medium mb-1" style={{ color: C.muted }}>{t("Paiement")}</span>
      <div className="flex flex-wrap gap-2 mb-3">{SALE_METHODS.map((m) => <Chip key={m} on={method === m} onClick={() => setMethod(m)}>{t(m)}</Chip>)}</div>
      <Field label={credit ? t("Client (obligatoire à crédit)") : t("Client (facultatif)")}>
        <select className={inputCls + " mb-2"} style={inputStyle} value={clientId} onChange={(e) => { setClientId(e.target.value); setClient(""); }}><option value="">{t("Choisir un client…")}</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        {!clientId && <input className={inputCls} style={inputStyle} value={client} onChange={(e) => setClient(e.target.value)} placeholder={t("Nom du nouveau client")} />}
      </Field>
      <div className="flex justify-between items-center mb-3"><b style={{ color: C.ink }}>{t("Total")}</b><b className="text-2xl" style={{ color: C.green }}>{fmt(pack.price * qty)} {cur}</b></div>
      <Btn full disabled={need} onClick={() => { onSubmit({ pack, qty, method, clientId, client: client.trim() || (clients.find((c) => c.id === clientId) || {}).name || "" }); onClose(); }}>{t("Valider la vente")}</Btn>
    </Sheet>
  );
}

/* ───────────── RH : paiements du personnel ───────────── */
function Paie({ d, api }) {
  const { cfg, employees, txs } = d; const cur = cfg.cur; const mk = today().slice(0, 7);
  const hist = txs.filter((x) => x.cat === "Salaire");
  const hoursOf = (id) => (d.regs.temps || []).filter((x) => x.empId === id && x.date.slice(0, 7) === mk).reduce((s, x) => s + x.hours, 0);
  return (
    <div>
      <PageHead title={t("Paiements du personnel")} sub={t("Salaire net du mois après absences")} />
      <div className="px-4 space-y-3">
        {employees.map((e) => {
          const n = netPay(d, e, mk); const paid = e.paidMonth === mk;
          return (
            <div key={e.id} className="rounded-2xl p-4" style={cardStyle}>
              <div className="flex items-start justify-between gap-2">
                <div><p className="font-bold" style={{ color: C.ink }}>{e.name}</p><p className="text-xs" style={{ color: C.muted }}>{e.post} · {hoursOf(e.id)} h {t("ce mois")}</p></div>
                {paid ? <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: C.green + "18", color: C.green }}>{t("Payé ✓")}</span> : <Btn small onClick={() => api.open({ k: "pay", emp: e })}>{t("Payer")}</Btn>}
              </div>
              <div className="mt-3 text-sm space-y-1" style={{ color: C.ink }}>
                <div className="flex justify-between"><span>{t("Salaire de base")}</span><span>{fmt(e.salary)} {cur}</span></div>
                {n.days > 0 && <div className="flex justify-between" style={{ color: C.red }}><span>{t("Absences injustifiées")} ({n.days} {t("j")})</span><span>− {fmt(n.cut)} {cur}</span></div>}
                <div className="flex justify-between font-extrabold pt-1 border-t" style={{ borderColor: C.line }}><span>{t("Net à payer")}</span><span style={{ color: C.green }}>{fmt(n.net)} {cur}</span></div>
              </div>
            </div>
          );
        })}
        {!employees.length && <p className="text-sm text-center py-8" style={{ color: C.muted }}>{t("Aucun salarié enregistré.")}</p>}
        {hist.length > 0 && (<><p className="font-bold mt-2" style={{ color: C.ink }}>{t("Derniers paiements")}</p><div className="rounded-2xl px-4" style={cardStyle}>{hist.slice(0, 20).map((x) => <TxRow key={x.id} x={x} cur={cur} />)}</div></>)}
      </div>
    </div>
  );
}

/* ───────────── Utilisateurs ───────────── */
function Utilisateurs({ d, api }) {
  const { employees, cfg } = d;
  return (
    <div>
      <PageHead title={t("Utilisateurs")} sub={t("Qui peut faire quoi")} action={<Btn small onClick={() => api.open({ k: "employee" })}><Plus size={16} /> {t("Ajouter")}</Btn>} />
      <div className="px-4 space-y-3">
        <div className="rounded-2xl p-4 flex items-center gap-3" style={cardStyle}>
          <span className="w-11 h-11 rounded-full flex items-center justify-center text-white" style={{ background: C.navy }}><ShieldCheck size={20} /></span>
          <div><p className="font-bold" style={{ color: C.ink }}>{cfg.biz}</p><p className="text-xs" style={{ color: C.muted }}>{t("Propriétaire · accès à tout")}</p></div>
        </div>
        {employees.map((e) => {
          const perms = e.perms || DEFAULT_EMP_PERMS;
          return (
            <button key={e.id} onClick={() => api.open({ k: "employee", item: e })} className="w-full rounded-2xl p-4" style={{ ...cardStyle }}>
              <p className="font-bold" style={{ color: C.ink }}>{e.name} <span className="text-xs font-normal" style={{ color: C.muted }}>· {e.post}</span></p>
              <p className="text-xs mt-1" style={{ color: C.muted }}>{perms.map((k) => t((modOf(k) || {}).l || k)).join(", ")}</p>
            </button>
          );
        })}
        {!employees.length && <p className="text-sm text-center py-6" style={{ color: C.muted }}>{t("Ajoutez un salarié : il aura son propre code et ne verra que les modules que vous choisissez.")}</p>}
      </div>
    </div>
  );
}

/* ───────────── Assistant Kassa IA (Claude) ───────────── */
function summarize(d) {
  const { cfg, txs, sales, products, suppliers, employees, clients, accts, moves } = d; const mk = today().slice(0, 7);
  const bal = balances(accts, cfg, txs, moves);
  const mt = txs.filter((x) => x.date.slice(0, 7) === mk);
  const inM = mt.filter((x) => x.type === "in").reduce((s, x) => s + x.amount, 0); const outM = mt.filter((x) => x.type === "out").reduce((s, x) => s + x.amount, 0);
  const cat = {}; mt.filter((x) => x.type === "out").forEach((x) => { cat[x.cat] = (cat[x.cat] || 0) + x.amount; });
  const prod = {}; sales.filter((x) => x.date.slice(0, 7) === mk).forEach((x) => { prod[x.name] = (prod[x.name] || 0) + x.total; });
  const top = Object.entries(prod).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([n, v]) => `${n}: ${v}`).join("; ") || "aucune";
  const low = products.filter((p) => p.stock <= cfg.lowStock).map((p) => `${p.name} (${p.stock})`).join(", ") || "aucun";
  return [
    `Activité : ${cfg.biz} (${cfg.kind}), devise ${cfg.cur}, objectif de ventes mensuel : ${cfg.goal || "non défini"}.`,
    `Soldes : ${accts.map((a) => `${a.name} ${bal[a.id]}`).join(" ; ")}.`,
    `Ce mois : entrées ${inM}, sorties ${outM}, ventes ${sales.filter((x) => x.date.slice(0, 7) === mk).reduce((s, x) => s + x.total, 0)}.`,
    `Sorties par catégorie : ${Object.entries(cat).map(([k, v]) => `${k}: ${v}`).join("; ") || "aucune"}.`,
    `Meilleurs produits du mois : ${top}. Stock bas : ${low}.`,
    `Créances clients : ${clients.reduce((s, c) => s + c.debt, 0)} (${clients.filter((c) => c.debt > 0).length} clients). Dettes fournisseurs : ${suppliers.reduce((s, x) => s + x.debt, 0)}.`,
    `Salariés : ${employees.length}, masse salariale ${employees.reduce((s, e) => s + e.salary, 0)}, non payés ce mois : ${employees.filter((e) => e.paidMonth !== mk).length}.`,
  ].join("\n");
}
async function askClaude(system, messages) {
  const r = await fetch(AI_URL, { method: "POST", headers: AI_HEADERS, body: JSON.stringify({ model: AI_MODEL, max_tokens: 1000, system, messages }) });
  if (!r.ok) throw new Error(String(r.status));
  const j = await r.json();
  return (j.content || []).map((b) => (b.type === "text" ? b.text : "")).filter(Boolean).join("\n").trim();
}
function AIView({ d, mode }) {
  const pilot = mode === "pilotage";
  const [msgs, setMsgs] = useState([]); const [input, setInput] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const end = useMemo(() => ({ current: null }), []);
  useEffect(() => { if (end.current) end.current.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);
  const modules = MODS.map((m) => m.l).join(", ");
  const system = pilot
    ? `Tu es le conseiller de pilotage de Kassa pour un petit entrepreneur (agriculteur, commerçant ou éleveur, Afrique francophone). Réponds en ${LANGS[LI].n}, en phrases simples, 150 mots maximum, avec 2 à 4 actions concrètes et chiffrées. Appuie-toi uniquement sur ces chiffres, sans rien inventer ; si une donnée manque, dis-le.\n\nDonnées actuelles :\n${summarize(d)}`
    : `Tu es l'assistant de l'application Kassa (gestion de caisse, stock, factures, comptabilité OHADA pour petits entrepreneurs). Réponds en ${LANGS[LI].n}, simplement, en 120 mots maximum. Modules disponibles : ${modules}. Explique où cliquer dans le menu. Ne donne pas de conseil juridique ou fiscal définitif.`;
  const quick = pilot ? ["Analyse mon mois", "Qui dois-je relancer en priorité ?", "Où puis-je réduire mes dépenses ?", "Mon stock est-il bien géré ?"] : ["Comment faire un dépôt sur Orange Money ?", "Comment créer une facture ?", "Comment donner un accès à un salarié ?", "À quoi sert la comptabilité OHADA ?"];
  const send = async (text) => {
    const q = (text ?? input).trim(); if (!q || busy) return;
    const next = [...msgs, { role: "user", content: q }]; setMsgs(next); setInput(""); setBusy(true); setErr("");
    try { const a = await askClaude(system, next.slice(-12)); setMsgs([...next, { role: "assistant", content: a || "…" }]); }
    catch (e) { setErr(t("L'assistant est indisponible pour le moment. Vérifiez votre connexion et réessayez.")); }
    setBusy(false);
  };
  return (
    <div className="flex flex-col" style={{ minHeight: "calc(100vh - 170px)" }}>
      <PageHead title={pilot ? t("Aide au pilotage") : t("Assistant Kassa IA")} sub={pilot ? t("Conseils à partir de vos chiffres") : t("Posez vos questions, en toute simplicité")} />
      <div className="px-4 flex-1">
        {!msgs.length && (
          <div className="rounded-2xl p-4 mb-3" style={cardStyle}>
            <p className="flex items-center gap-2 font-bold mb-2" style={{ color: C.ink }}><Sparkles size={18} color={C.gold} /> {pilot ? t("Votre conseiller de gestion") : t("Votre assistant")}</p>
            <div className="flex flex-wrap gap-2">{quick.map((q) => <Chip key={q} color={C.violet} onClick={() => send(t(q))}>{t(q)}</Chip>)}</div>
          </div>
        )}
        <div className="space-y-3">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className="rounded-2xl px-4 py-3 text-sm max-w-[88%]" style={{ whiteSpace: "pre-wrap", background: m.role === "user" ? C.green : "#fff", color: m.role === "user" ? "#fff" : C.ink, boxShadow: m.role === "user" ? "none" : cardStyle.boxShadow }}>{m.content}</div>
            </div>
          ))}
          {busy && <div className="text-sm px-2" style={{ color: C.muted }}>{t("Réflexion en cours…")}</div>}
          {err && <div className="text-sm rounded-xl p-3" style={{ background: C.red + "12", color: C.red }}>{err}</div>}
          <div ref={(el) => { end.current = el; }} />
        </div>
      </div>
      <div className="sticky px-4 py-3 flex gap-2" style={{ bottom: 84, background: C.bg }}>
        <input className={inputCls} style={inputStyle} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }} placeholder={t("Écrivez votre question…")} />
        <Btn disabled={busy || !input.trim()} onClick={() => send()}><Send size={18} /></Btn>
      </div>
    </div>
  );
}

/* ───────────── Personnaliser mon espace (propre à chaque utilisateur) ───────────── */
function Perso({ pref, setPref, allowed, lang, onLang }) {
  const shown = (k) => !(pref.hidden || []).includes(k);
  const favs = pref.favs || [];
  const toggleFav = (k) => setPref({ favs: favs.includes(k) ? favs.filter((x) => x !== k) : favs.length >= 4 ? favs : [...favs, k] });
  const toggleHide = (k) => setPref({ hidden: shown(k) ? [...(pref.hidden || []), k] : (pref.hidden || []).filter((x) => x !== k) });
  const mods = ALL_MODS.filter((m) => allowed.includes(m.k));
  return (
    <div>
      <PageHead title={t("Mon espace")} sub={t("Réglages visibles par vous seul")} />
      <div className="px-4 space-y-3">
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-3 flex items-center gap-2" style={{ color: C.ink }}><Palette size={16} color={C.green} /> {t("Couleur")}</p>
          <div className="flex flex-wrap gap-3">
            {THEMES.map((th) => (
              <button key={th.k} onClick={() => setPref({ theme: th.k })} className="flex flex-col items-center gap-1" aria-label={th.l}>
                <span className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: th.a, outline: (pref.theme || "emeraude") === th.k ? `3px solid ${C.gold}` : "none", outlineOffset: 2 }}>{(pref.theme || "emeraude") === th.k && <Check size={18} color="#fff" />}</span>
                <span className="text-xs" style={{ color: C.muted }}>{t(th.l)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-1" style={{ color: C.ink }}>{t("Raccourcis du bas")}</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Choisissez jusqu'à 4 modules : {n}/4", { n: favs.length })}</p>
          <div className="flex flex-wrap gap-2">{mods.map((m) => <Chip key={m.k} on={favs.includes(m.k)} onClick={() => toggleFav(m.k)}>{t(m.l)}</Chip>)}</div>
        </div>
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-1" style={{ color: C.ink }}>{t("Écran de démarrage")}</p>
          <select className={inputCls} style={inputStyle} value={pref.home || ""} onChange={(e) => setPref({ home: e.target.value })}>
            <option value="">{t("Par défaut")}</option>{mods.filter((m) => !m.act).map((m) => <option key={m.k} value={m.k}>{t(m.l)}</option>)}
          </select>
        </div>
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-1" style={{ color: C.ink }}>{t("Modules dans mon menu")}</p>
          <p className="text-xs mb-3" style={{ color: C.muted }}>{t("Masquez ce que vous n'utilisez pas. Vous pouvez les retrouver par la recherche.")}</p>
          {GROUPS.map((g) => {
            const ms = mods.filter((m) => m.g === g.k); if (!ms.length) return null;
            return (
              <div key={g.k} className="mb-3">
                <p className="text-sm font-semibold mb-1" style={{ color: C.ink }}>{t(g.l)}</p>
                <div className="flex flex-wrap gap-2">{ms.map((m) => <Chip key={m.k} on={shown(m.k)} color={C.blue} onClick={() => toggleHide(m.k)}>{shown(m.k) ? "✓ " : ""}{t(m.l)}</Chip>)}</div>
              </div>
            );
          })}
        </div>
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-3 flex items-center gap-2" style={{ color: C.ink }}><Globe size={16} color={C.green} /> {t("Langue")}</p>
          <LangPicker lang={lang} onPick={onLang} />
        </div>
      </div>
    </div>
  );
}

/* ───────────── Guide d'utilisation ───────────── */
const GUIDE = [
  ["Premiers pas", ["Ouvrez le menu (☰) pour voir tous les modules.", "Utilisez la recherche du menu pour trouver un module en tapant un mot (ex : facture, retrait, salaire).", "Ajoutez vos produits dans Produits et prix, puis vendez depuis Caisse."]],
  ["Dépôts et retraits d'argent", ["Allez dans Trésorerie → Comptes.", "Sur le compte voulu (Espèces, Orange Money, MTN MoMo, Banque…), touchez Dépôt ou Retrait.", "Indiquez le montant et les frais éventuels : le solde des deux comptes se met à jour tout de suite.", "Les frais sont ajoutés automatiquement aux dépenses."]],
  ["Devis et factures", ["Documents → Devis ou Factures clients → Nouveau.", "Ajoutez vos lignes, la TVA si besoin, puis Enregistrer.", "Ouvrez le document pour Imprimer, Télécharger ou l'envoyer par WhatsApp.", "Une facture émise à crédit apparaît dans Créances ; à l'encaissement, l'argent entre dans le compte choisi."]],
  ["Comptabilité OHADA", ["Trésorerie → Comptabilité OHADA : le journal se remplit tout seul depuis vos ventes, dépenses et mouvements.", "Consultez la Balance, le Résultat et le Bilan simplifié.", "Exportez le journal en CSV pour votre comptable."]],
  ["Stocks et achats", ["Dépôts : créez vos lieux de stockage ; Distribution : déplacez du stock entre eux.", "Packs : vendez plusieurs produits ensemble.", "Achats : Commande → Bon de commande → Réception (le stock augmente) → Facture fournisseur (la dette est suivie)."]],
  ["Personnel", ["Salaires : payez vos salariés ; Temps de travail : notez les heures ; Absences : congés et maladies.", "Paiements du personnel calcule le net après absences injustifiées.", "Utilisateurs : donnez à chaque salarié un code et les modules qu'il peut voir."]],
  ["Mon espace", ["Menu → Personnaliser mon espace : couleur, raccourcis du bas, modules masqués et langue, propres à chaque utilisateur."]],
  ["Abonnement annuel", ["Payez la cotisation annuelle sur le compte du créateur indiqué dans Mon abonnement.", "Envoyez la référence affichée : vous recevez un code d'activation à saisir dans l'application."]],
];
function Guide() {
  const [o, setO] = useState(0);
  return (
    <div>
      <PageHead title={t("Guide d'utilisation")} sub={t("Mode d'emploi pas à pas")} />
      <div className="px-4 space-y-2">
        {GUIDE.map(([title, steps], i) => (
          <div key={title} className="rounded-2xl" style={cardStyle}>
            <button className="w-full flex items-center justify-between p-4" style={START} onClick={() => setO(o === i ? -1 : i)}><b style={{ color: C.ink }}>{t(title)}</b><ChevronDown size={18} color={C.muted} style={{ transform: o === i ? "rotate(180deg)" : "none", transition: "transform .2s" }} /></button>
            {o === i && <ol className="px-4 pb-4 text-sm space-y-2" style={{ color: C.ink, listStyle: "decimal", paddingInlineStart: 36 }}>{steps.map((s) => <li key={s}>{t(s)}</li>)}</ol>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Abonnement annuel → compte du créateur ───────────── */
function Abonnement({ d, onActivate, deviceId, forced }) {
  const { sub } = d; const st = subStatus(sub);
  const ref = `${deviceId}-${sub.history.length + 1}`;
  const [code, setCode] = useState(""); const [err, setErr] = useState(false);
  const [open, setOpen] = useState(false); const [pass, setPass] = useState(""); const [gref, setGref] = useState("");
  const priceTxt = `${fmt(PRICE)} ${PRICE_CUR}`;
  const statusTxt = st.s === "active" ? `✅ ${t("Actif jusqu'au {date}", { date: dstr(sub.paidUntil, { day: "numeric", month: "long", year: "numeric" }) })}`
    : st.s === "trial" ? `🎁 ${t("Essai gratuit : {n} jour(s) restant(s)", { n: st.left })}` : `⛔ ${t("Essai terminé. Abonnez-vous pour continuer.")}`;
  const perks = ["Ventes, caisse et stock illimités", "Comptes, dépôts et retraits", "Devis, factures imprimables", "Comptabilité OHADA automatique", "Assistant IA et aide au pilotage", "Salariés avec accès personnalisés", "10 langues"];
  const proof = t("Bonjour {n}, j'ai payé ma cotisation annuelle Kassa ({amt}). Référence : {ref}.", { n: CREATOR.name, amt: priceTxt, ref });
  const unlocked = pass === CREATOR.secret;
  const validate = () => { if (onActivate(code.trim(), ref)) { setCode(""); setErr(false); } else setErr(true); };
  const copyRef = async () => { try { await navigator.clipboard.writeText(ref); } catch (e) { /* ignoré */ } };
  return (
    <div>
      <PageHead title={t("Abonnement")} sub={t("Un paiement par an")} />
      <div className="px-4">
        <div className="rounded-3xl p-5" style={{ background: `linear-gradient(135deg, ${C.gold}, #E58E1F)` }}>
          <p className="text-sm font-semibold" style={{ color: C.navy }}>KASSA</p>
          <p className="text-4xl font-black" style={{ color: C.navy }} dir="ltr">{priceTxt}<span className="text-base font-bold"> / {t("an")}</span></p>
          <p className="text-sm mt-2 font-medium" style={{ color: C.navy }}>{statusTxt}</p>
        </div>
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>{perks.map((p) => <div key={p} className="flex items-center gap-2 py-1 text-sm" style={{ color: C.ink }}><Check size={16} color={C.green} /> {t(p)}</div>)}</div>
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <p className="font-bold mb-1 flex items-center gap-2" style={{ color: C.ink }}><Crown size={16} color={C.gold} /> {t("Compte du créateur")}</p>
          <p className="text-sm mb-3" style={{ color: C.muted }}>{t("Payez la cotisation annuelle à :")} <b style={{ color: C.ink }}>{CREATOR.name}</b></p>
          {CREATOR.accounts.map((a) => (
            <div key={a.k} className="flex items-center justify-between rounded-xl px-3 py-3 mb-2" style={{ background: C.bg }}>
              <span className="text-sm font-semibold" style={{ color: C.ink }}>{t(a.k)}</span>
              <b dir="ltr" style={{ color: a.num ? C.green : C.muted }}>{a.num || t("à renseigner")}</b>
            </div>
          ))}
          <p className="text-xs mt-3 mb-1" style={{ color: C.muted }}>{t("Votre référence (à indiquer avec le paiement) :")}</p>
          <button onClick={copyRef} className="w-full rounded-xl px-3 py-3 text-lg font-black tracking-widest text-center" dir="ltr" style={{ background: C.navy, color: C.gold }}>{ref}</button>
          <a href={waLink(proof, CREATOR.whatsapp)} target="_blank" rel="noreferrer" className="mt-3 px-4 py-3 rounded-xl font-semibold text-center text-white block" style={{ background: "#25A244" }}>{t("Envoyer ma preuve de paiement (WhatsApp)")}</a>
        </div>
        <div className="rounded-2xl p-4 mt-4" style={cardStyle}>
          <p className="font-bold mb-1" style={{ color: C.ink }}>{t("J'ai reçu mon code d'activation")}</p>
          <input dir="ltr" className={inputCls + " tracking-widest text-lg text-center"} style={inputStyle} inputMode="numeric" maxLength={8} value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 8)); setErr(false); }} placeholder="00000000" />
          {err && <p className="text-xs mt-1" style={{ color: C.red }}>{t("Code incorrect. Vérifiez-le ou contactez le créateur.")}</p>}
          <div className="mt-3"><Btn full disabled={code.length !== 8} onClick={validate}><Check size={18} /> {t("Activer pour 1 an")}</Btn></div>
        </div>
        {sub.history.length > 0 && (
          <>
            <p className="font-bold mt-5 mb-2" style={{ color: C.ink }}>{t("Historique")}</p>
            <div className="rounded-2xl px-4" style={cardStyle}>{sub.history.map((h) => {
              const amount = Number(h.amount || CREATOR.activationAmount || PRICE);
              const currency = h.currency || CREATOR.activationCurrency || PRICE_CUR;
              return <div key={h.id} className="flex justify-between py-3 border-b last:border-0" style={{ borderColor: C.line }}><div><p className="text-sm font-semibold" style={{ color: C.ink }}>{t(h.method)}</p><p className="text-xs" style={{ color: C.muted }}>{relDay(h.date)}</p></div><b style={{ color: C.green }} dir="ltr">{fmt(amount)} {currency}</b></div>;
            })}</div>
          </>
        )}
        <button className="text-xs mt-6 underline" style={{ color: C.muted }} onClick={() => setOpen(!open)}>{t("Espace créateur")}</button>
        {open && (
          <div className="rounded-2xl p-4 mt-2" style={cardStyle}>
            <Field label={t("Phrase secrète du créateur")}><input type="password" className={inputCls} style={inputStyle} value={pass} onChange={(e) => setPass(e.target.value)} /></Field>
            {unlocked && (
              <>
                <Field label={t("Référence envoyée par le cotisant")}><input dir="ltr" className={inputCls + " uppercase"} style={inputStyle} value={gref} onChange={(e) => setGref(e.target.value.trim().toUpperCase())} placeholder="XXXXXXXX-1" /></Field>
                {gref.length >= 3 && <div className="rounded-xl p-3 text-center" style={{ background: C.green + "15" }}><p className="text-xs" style={{ color: C.muted }}>{t("Code d'activation à envoyer")}</p><p className="text-3xl font-black tracking-widest" dir="ltr" style={{ color: C.green }}>{activationCode(gref)}</p></div>}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────── Tableau de bord du créateur ───────────── */
function CreatorDashboard({ d, deviceId }) {
  const [pass, setPass] = useState("");
  const [ref, setRef] = useState("");
  const unlocked = pass === CREATOR.secret;
  const st = subStatus(d.sub);
  const history = d.sub.history || [];
  const revenue = history.reduce((sum, h) => sum + Number(h.amount || CREATOR.activationAmount || PRICE), 0);
  const configured = CREATOR.accounts.filter((a) => a.num).length;
  const statusLabel = st.s === "active"
    ? t("Abonnement actif")
    : st.s === "trial"
      ? t("Essai gratuit")
      : t("Abonnement expiré");
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); } catch (e) { /* ignoré */ }
  };

  return (
    <div>
      <PageHead title={t("Tableau de bord créateur")} sub={CREATOR.name} />
      <div className="px-4 space-y-4">
        <div className="rounded-2xl p-4" style={cardStyle}>
          <p className="font-bold mb-3 flex items-center gap-2" style={{ color: C.ink }}><ShieldCheck size={18} color={C.gold} /> {t("Accès créateur")}</p>
          <Field label={t("Phrase secrète du créateur")}><input type="password" className={inputCls} style={inputStyle} value={pass} onChange={(e) => setPass(e.target.value)} /></Field>
          {!unlocked && <p className="text-xs mt-2" style={{ color: C.muted }}>{t("La connexion secrète protège les outils de génération des codes.")}</p>}
        </div>

        {unlocked && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl p-4" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Activations")}</p><p className="text-3xl font-black mt-1" style={{ color: C.green }}>{history.length}</p></div>
              <div className="rounded-2xl p-4" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Revenus estimés")}</p><p className="text-xl font-black mt-2" dir="ltr" style={{ color: C.green }}>{fmt(revenue)} {PRICE_CUR}</p></div>
              <div className="rounded-2xl p-4" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Statut")}</p><p className="text-sm font-bold mt-2" style={{ color: st.s === "expired" ? C.red : C.green }}>{statusLabel}</p></div>
              <div className="rounded-2xl p-4" style={cardStyle}><p className="text-xs" style={{ color: C.muted }}>{t("Comptes configurés")}</p><p className="text-2xl font-black mt-1" style={{ color: C.blue }}>{configured}/{CREATOR.accounts.length}</p></div>
            </div>

            <div className="rounded-2xl p-4" style={cardStyle}>
              <p className="font-bold mb-3" style={{ color: C.ink }}>{t("Générer un code d'activation")}</p>
              <Field label={t("Référence du paiement")}>
                <input dir="ltr" className={inputCls + " uppercase"} style={inputStyle} value={ref} onChange={(e) => setRef(e.target.value.trim().toUpperCase())} placeholder={`${deviceId}-1`} />
              </Field>
              {ref.length >= 3 ? (
                <button onClick={() => copy(activationCode(ref))} className="w-full mt-3 rounded-xl p-4 text-center" style={{ background: C.green + "15" }}>
                  <p className="text-xs" style={{ color: C.muted }}>{t("Code à envoyer au cotisant — touchez pour copier")}</p>
                  <p className="text-3xl font-black tracking-widest mt-1" dir="ltr" style={{ color: C.green }}>{activationCode(ref)}</p>
                </button>
              ) : (
                <p className="text-xs mt-2" style={{ color: C.muted }}>{t("Saisissez la référence indiquée dans la preuve de paiement.")}</p>
              )}
            </div>

            <div className="rounded-2xl p-4" style={cardStyle}>
              <p className="font-bold mb-3" style={{ color: C.ink }}>{t("Appareil actuel")}</p>
              <button onClick={() => copy(deviceId)} className="w-full flex items-center justify-between rounded-xl px-3 py-3" style={{ background: C.bg }}>
                <span className="text-sm" style={{ color: C.muted }}>{t("Identifiant")}</span>
                <b dir="ltr" style={{ color: C.ink }}>{deviceId}</b>
              </button>
              {d.sub.paidUntil && <p className="text-xs mt-3" style={{ color: C.muted }}>{t("Abonnement actif jusqu'au")} <b dir="ltr" style={{ color: C.ink }}>{dstr(d.sub.paidUntil, { day: "numeric", month: "long", year: "numeric" })}</b></p>}
              <p className="text-xs mt-2" style={{ color: C.muted }}>{t("Référence suggérée")} : <b dir="ltr" style={{ color: C.ink }}>{deviceId}-{history.length + 1}</b></p>
            </div>

            <div className="rounded-2xl px-4" style={cardStyle}>
              <p className="font-bold py-4" style={{ color: C.ink }}>{t("Historique des activations")}</p>
              {history.length ? history.map((h) => {
                const amount = Number(h.amount || CREATOR.activationAmount || PRICE);
                const currency = h.currency || CREATOR.activationCurrency || PRICE_CUR;
                return (
                  <div key={h.id} className="flex items-center justify-between border-t py-3" style={{ borderColor: C.line }}>
                    <div><p className="text-sm font-semibold" style={{ color: C.ink }}>{t(h.method)}</p><p className="text-xs" style={{ color: C.muted }}>{relDay(h.date)}</p></div>
                    <b dir="ltr" style={{ color: C.green }}>{fmt(amount)} {currency}</b>
                  </div>
                );
              }) : <p className="text-sm pb-4" style={{ color: C.muted }}>{t("Aucune activation enregistrée sur cet appareil.")}</p>}
            </div>

            <div className="rounded-2xl p-4" style={cardStyle}>
              <p className="font-bold mb-3" style={{ color: C.ink }}>{t("Comptes de paiement")}</p>
              {CREATOR.accounts.map((a) => (
                <div key={a.k} className="flex justify-between gap-3 py-2 text-sm">
                  <span style={{ color: C.muted }}>{t(a.k)}</span>
                  <b dir="ltr" className="text-end" style={{ color: a.num ? C.green : C.red }}>{a.num || t("À renseigner")}</b>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ───────────── Menu latéral (comme sur la photo) ───────────── */
function SideMenu({ cfg, isAdmin, name, allowed, hidden, tab, go, onLock, onClose, wide, openG, setOpenG }) {
  const [q, setQ] = useState("");
  const ok = (m) => allowed.includes(m.k);
  const vis = (m) => ok(m) && !hidden.includes(m.k);
  const hits = q.trim() ? ALL_MODS.filter((m) => ok(m) && norm(`${t(m.l)} ${m.l} ${m.kw}`).includes(norm(q))) : [];
  const gname = (k) => { const m = modOf(k); const g = GROUPS.find((x) => x.k === (m || {}).g); return g ? t(g.l) : ""; };
  const Item = ({ m, sub }) => {
    const I = m.i; const on = tab === m.k;
    return (
      <button onClick={() => { go(m.k); setQ(""); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-start transition active:scale-95"
        style={{ background: on ? "rgba(255,255,255,.16)" : "transparent", color: "#fff", boxShadow: on ? `inset 3px 0 0 ${C.gold}` : "none" }}>
        <I size={19} color={on ? C.gold : "rgba(255,255,255,.85)"} />
        <span className="flex-1 text-sm font-semibold">{t(m.l)}{sub ? <span className="block text-xs font-normal" style={{ color: "rgba(255,255,255,.6)" }}>{sub}</span> : null}</span>
      </button>
    );
  };
  return (
    <div className="flex flex-col h-full" style={{ background: `linear-gradient(180deg, ${C.navy} 0%, ${C.greenDark} 100%)`, width: wide ? 300 : "min(86vw, 320px)", color: "#fff" }}>
      <div className="flex items-center gap-3 px-4 pt-5 pb-3">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.gold }}><Wallet size={20} color={C.navy} /></span>
        <div className="flex-1 min-w-0"><p className="font-black tracking-wide">KASSA</p><p className="text-xs truncate" style={{ color: "rgba(255,255,255,.65)" }}>{cfg.biz}</p></div>
        {!wide && <button onClick={onClose} className="p-2 rounded-full" style={{ background: "rgba(255,255,255,.12)" }} aria-label="close"><X size={18} color="#fff" /></button>}
      </div>
      <div className="px-3 pb-2">
        <div className="relative">
          <Search size={16} color="rgba(255,255,255,.7)" style={{ position: "absolute", top: 13, insetInlineStart: 12 }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Rechercher un module…")} className="w-full rounded-xl py-2.5 outline-none text-sm" style={{ background: "rgba(255,255,255,.12)", color: "#fff", paddingInlineStart: 36, paddingInlineEnd: 12, border: "1px solid rgba(255,255,255,.18)" }} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1">
        {q.trim() ? (
          <>
            {hits.map((m) => <Item key={m.k} m={m} sub={gname(m.k)} />)}
            {!hits.length && <p className="text-sm px-3 py-6 text-center" style={{ color: "rgba(255,255,255,.7)" }}>{t("Aucun module trouvé.")}</p>}
          </>
        ) : (
          <>
            {TOP.filter(vis).map((m) => <Item key={m.k} m={m} />)}
            {GROUPS.map((g) => {
              const ms = MODS.filter((m) => m.g === g.k && vis(m)); if (!ms.length) return null;
              const o = openG.includes(g.k) || ms.some((m) => m.k === tab); const GI = g.i;
              return (
                <div key={g.k} className="rounded-2xl mt-2" style={{ background: "rgba(255,255,255,.07)" }}>
                  <button onClick={() => setOpenG(o ? openG.filter((x) => x !== g.k) : [...openG, g.k])} className="w-full flex items-center gap-3 px-3 py-3 text-start">
                    <GI size={19} color={C.gold} /><span className="flex-1 text-sm font-extrabold tracking-wide" style={{ textTransform: "uppercase" }}>{t(g.l)}</span>
                    <ChevronDown size={16} color="rgba(255,255,255,.8)" style={{ transform: o ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
                  </button>
                  {o && <div className="px-2 pb-2 space-y-0.5">{ms.map((m) => <Item key={m.k} m={m} />)}</div>}
                </div>
              );
            })}
          </>
        )}
      </div>
      <div className="px-3 pt-2 pb-4" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
        <div className="flex items-center gap-3 px-2 py-2">
          <ShieldCheck size={22} color={C.gold} />
          <div className="min-w-0"><p className="text-sm font-extrabold truncate">{name || cfg.biz}</p><p className="text-xs" style={{ color: "rgba(255,255,255,.65)" }}>{isAdmin ? t("Propriétaire") : t("Salarié")} · {t("Session connectée")}</p></div>
        </div>
        <button onClick={onLock} className="w-full mt-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.25)" }}><LogOut size={16} /> {t("Se déconnecter")}</button>
        <p className="text-xs text-end mt-2" style={{ color: "rgba(255,255,255,.45)" }}>KASSA 2.0</p>
      </div>
    </div>
  );
}

/* ───────────── Application ───────────── */
const EMPTY_CFG = { biz: "", kind: "commercant", cur: "FCFA", phone: "", opening: 0, goal: 0, lowStock: 5, addr: "", niu: "", rccm: "", footer: "" };
const EMPTY_REGS = { devis: [], facture: [], bc: [], commandes: [], rec: [], ff: [], rf: [], contrats: [], temps: [], absences: [], depots: [], dist: [], packs: [], led: [] };
const EMPTY_SUB = () => ({ start: today(), paidUntil: null, history: [] });
const DEFAULT_FAVS = ["dash", "vendre", "comptes", "caisse"];

function useWide() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth >= 900 : false);
  useEffect(() => { const f = () => setW(window.innerWidth >= 900); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  return w;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [lang, setLangState] = useState("fr");
  const [phase, setPhase] = useState("setup");
  const [adminCode, setAdminCode] = useState("");
  const [session, setSession] = useState(null);
  const [cfg, setCfg] = useState(EMPTY_CFG);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [txs, setTxs] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [events, setEvents] = useState([]);
  const [clients, setClients] = useState([]);
  const [seq, setSeq] = useState(0);
  const [sub, setSub] = useState(EMPTY_SUB());
  const [accts, setAccts] = useState(DEFAULT_ACCTS);
  const [moves, setMoves] = useState([]);
  const [regs, setRegs] = useState(EMPTY_REGS);
  const [cnt, setCnt] = useState({});
  const [prefs, setPrefs] = useState({});
  const [deviceId, setDeviceId] = useState("");
  const [tab, setTab] = useState("dash");
  const [sheet, setSheet] = useState(null);
  const [toast, setToast] = useState("");
  const [fails, setFails] = useState(0);
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const [openG, setOpenG] = useState([]);
  const wide = useWide();

  setLang(lang);
  setAccts_(accts);
  const mk = today().slice(0, 7);
  const uKey = session?.role === "emp" ? session.id : "admin";
  const pref = prefs[uKey] || {};
  const th = THEMES.find((x) => x.k === pref.theme) || THEMES[0];
  C.green = th.a; C.greenDark = th.d;
  const notify = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const close = () => setSheet(null);
  const wrap = (node) => <div dir={RTL ? "rtl" : "ltr"}>{node}</div>;

  /* Sauvegarde persistante (v3, reprend les données v2 si elles existent) */
  useEffect(() => {
    (async () => {
      try {
        const raw = (await KV.get(STORE_KEY)) || (await KV.get("kassa:v2"));
        if (raw) {
          const s = JSON.parse(raw);
          setLangState(s.lang || "fr"); setAdminCode(s.adminCode); setCfg({ ...EMPTY_CFG, ...s.cfg }); setProducts(s.products || []);
          setSales(s.sales || []); setTxs(s.txs || []); setSuppliers(s.suppliers || []); setEmployees(s.employees || []);
          setEvents(s.events || []); setClients(s.clients || []); setSeq(s.seq || 0);
          const savedSub = s.sub || EMPTY_SUB();
          setSub({
            ...savedSub,
            history: (savedSub.history || []).map((h) => ({
              ...h,
              amount: Number(h.amount || CREATOR.activationAmount),
              currency: h.currency || CREATOR.activationCurrency,
            })),
          });
          setAccts(s.accts && s.accts.length ? s.accts : DEFAULT_ACCTS); setMoves(s.moves || []); setRegs({ ...EMPTY_REGS, ...(s.regs || {}) });
          setCnt(s.cnt || {}); setPrefs(s.prefs || {}); setDeviceId(s.deviceId || uid().toUpperCase());
          if (s.adminCode) setPhase("lock");
        } else setDeviceId(uid().toUpperCase());
      } catch (e) { setDeviceId(uid().toUpperCase()); }
      setLoaded(true);
    })();
  }, []);
  useEffect(() => {
    if (!loaded || phase === "setup") return;
    const tm = setTimeout(() => { KV.set(STORE_KEY, JSON.stringify({ lang, adminCode, cfg, products, sales, txs, suppliers, employees, events, clients, seq, sub, accts, moves, regs, cnt, prefs, deviceId })); }, 400);
    return () => clearTimeout(tm);
  }, [loaded, phase, lang, adminCode, cfg, products, sales, txs, suppliers, employees, events, clients, seq, sub, accts, moves, regs, cnt, prefs, deviceId]);

  /* Accès */
  const startSession = (sess, first) => {
    const p = prefs[sess.role === "emp" ? sess.id : "admin"] || {};
    if (p.lang && p.lang !== lang) setLangState(p.lang);
    setSession(sess); setTab(p.home || first); setFails(0); setPhase("app"); setDrawer(false);
  };
  const finishSetup = ({ biz, kind, cur, code }) => {
    setCfg({ ...EMPTY_CFG, biz, kind, cur }); setAdminCode(code); setSub(EMPTY_SUB());
    setSession({ role: "admin", name: "" }); setTab("dash"); setPhase("app");
  };
  const unlock = (code) => {
    if (code === adminCode) return startSession({ role: "admin", name: "" }, "dash");
    const e = employees.find((x) => x.code === code);
    if (e) return startSession({ role: "emp", name: e.name, id: e.id }, (e.perms || DEFAULT_EMP_PERMS)[0] || "ventes");
    const f = fails + 1;
    if (f >= 5) { setBlockedUntil(Date.now() + 30000); setFails(0); } else setFails(f);
  };
  const lock = () => { setSession(null); setSheet(null); setDrawer(false); setPhase("lock"); };
  const resetAll = async () => {
    await KV.del(STORE_KEY); await KV.del("kassa:v2");
    setCfg(EMPTY_CFG); setProducts([]); setSales([]); setTxs([]); setSuppliers([]); setEmployees([]); setEvents([]); setClients([]); setSeq(0);
    setAccts(DEFAULT_ACCTS); setMoves([]); setRegs(EMPTY_REGS); setCnt({}); setPrefs({});
    setSub(EMPTY_SUB()); setAdminCode(""); setSession(null); setSheet(null); setTab("dash"); setPhase("setup");
  };

  /* Opérations de base */
  const pushTx = (x) => setTxs((a) => [{ id: uid(), date: today(), ...x }, ...a]);
  const led = (e) => setRegs((r) => ({ ...r, led: [{ id: uid(), date: today(), auto: true, ...e }, ...(r.led || [])] }));
  const stockAdd = (pid, q) => setProducts((ps) => ps.map((p) => (p.id === pid ? { ...p, stock: Math.max(0, p.stock + q) } : p)));
  const saleAccount = cfg.kind === "agriculteur" || cfg.kind === "eleveur" ? "702" : "701";
  const sell = ({ pid, qty, method, client, clientId }) => {
    const p = products.find((x) => x.id === pid); if (!p) return;
    const total = p.price * qty; const no = seq + 1;
    const sale = { id: uid(), no, date: today(), pid, name: p.name, qty, unit: p.unit, total, method, client };
    const pts = Math.floor(total / 1000);
    setSeq(no);
    setProducts((ps) => ps.map((x) => (x.id === pid ? { ...x, stock: x.stock - qty } : x)));
    setSales((s) => [sale, ...s]);
    const credit = method === "À crédit";
    if (clientId) setClients((l) => l.map((x) => (x.id === clientId ? { ...x, debt: x.debt + (credit ? total : 0), points: (x.points || 0) + pts } : x)));
    else if (client) setClients((l) => [...l, { id: uid(), name: client, phone: "", debt: credit ? total : 0, points: pts }]);
    if (!credit) pushTx({ type: "in", amount: total, label: "", ref: { k: "Vente", name: `${p.name} × ${qty}` }, cat: "Vente", method });
    notify(credit ? t("Vente à crédit enregistrée ✅") : t("Vente enregistrée ✅"));
    setSheet({ k: "receipt", sale });
  };
  const sellPack = ({ pack, qty, method, client, clientId }) => {
    const total = pack.price * qty; const no = seq + 1; const credit = method === "À crédit"; const pts = Math.floor(total / 1000);
    const sale = { id: uid(), no, date: today(), pid: null, name: pack.name, qty, unit: t("pack"), total, method, client };
    setSeq(no); setSales((s) => [sale, ...s]);
    setProducts((ps) => ps.map((p) => { const it = pack.items.find((x) => x.pid === p.id); return it ? { ...p, stock: Math.max(0, p.stock - it.qty * qty) } : p; }));
    if (clientId) setClients((l) => l.map((x) => (x.id === clientId ? { ...x, debt: x.debt + (credit ? total : 0), points: (x.points || 0) + pts } : x)));
    else if (client) setClients((l) => [...l, { id: uid(), name: client, phone: "", debt: credit ? total : 0, points: pts }]);
    if (!credit) pushTx({ type: "in", amount: total, label: "", ref: { k: "Vente", name: `${pack.name} × ${qty}` }, cat: "Vente", method });
    notify(t("Vente enregistrée ✅")); setSheet({ k: "receipt", sale });
  };
  const saveProduct = (p) => { setProducts((a) => (a.some((x) => x.id === p.id) ? a.map((x) => (x.id === p.id ? p : x)) : [...a, p])); notify(t("Produit enregistré ✅")); };
  const saveEmployee = (e) => { setEmployees((a) => (a.some((x) => x.id === e.id) ? a.map((x) => (x.id === e.id ? e : x)) : [...a, e])); notify(t("Salarié enregistré ✅")); };
  const paySalary = (e, amount) => {
    pushTx({ type: "out", amount: amount ?? e.salary, label: "", ref: { k: "Salaire", name: e.name }, cat: "Salaire", method: "Espèces" });
    setEmployees((a) => a.map((x) => (x.id === e.id ? { ...x, paidMonth: mk } : x)));
    notify(t("Salaire payé ✅"));
  };
  const addDebt = (s, a) => {
    setSuppliers((l) => l.map((x) => (x.id === s.id ? { ...x, debt: x.debt + a } : x)));
    led({ j: "AC", lib: `${t("Achat à crédit")} – ${s.name}`, l: [["601", a, 0], ["401", 0, a]] });
    notify(t("Achat à crédit ajouté ✅"));
  };
  const reduceDebt = (s, a) => {
    const amt = Math.min(a, s.debt); if (!amt) return;
    setSuppliers((l) => l.map((x) => (x.id === s.id ? { ...x, debt: x.debt - amt } : x)));
    led({ j: "AC", lib: `${t("Avoir fournisseur")} – ${s.name}`, l: [["401", amt, 0], ["601", 0, amt]] });
  };
  const paySupplier = (s, a, method = "Espèces") => {
    const amt = Math.min(a, s.debt);
    setSuppliers((l) => l.map((x) => (x.id === s.id ? { ...x, debt: x.debt - amt } : x)));
    pushTx({ type: "out", amount: amt, label: "", ref: { k: "Paiement", name: s.name }, cat: "Achat fournisseur", method });
    notify(t("Paiement enregistré ✅"));
  };
  const collect = (c, a, method = "Espèces") => {
    const amt = Math.min(a, c.debt);
    setClients((l) => l.map((x) => (x.id === c.id ? { ...x, debt: x.debt - amt } : x)));
    pushTx({ type: "in", amount: amt, label: "", ref: { k: "Encaissement", name: c.name }, cat: "Encaissement client", method });
    notify(t("Encaissement enregistré ✅"));
  };
  const saveSettings = (c, newCode) => { setCfg(c); if (newCode) setAdminCode(newCode); notify(t("Modifications enregistrées ✅")); };
  const activate = (code, ref) => {
    if (code !== activationCode(ref)) return false;
    const td = today();
    setSub((s) => ({
      ...s,
      paidUntil: addYear(s.paidUntil && s.paidUntil > td ? s.paidUntil : td),
      history: [{
        id: uid(),
        date: td,
        method: "Code créateur",
        ref,
        amount: CREATOR.activationAmount,
        currency: CREATOR.activationCurrency,
      }, ...s.history],
    }));
    notify(t("Abonnement activé ✅")); return true;
  };

  /* Comptes : dépôt, retrait, virement */
  const addMove = ({ kind, from, to, amount, fee, note, payer }) => {
    setMoves((a) => [{ id: uid(), date: today(), kind, from, to, amount, note }, ...a]);
    if (fee > 0) { const ac = accts.find((x) => x.id === payer) || accts[0]; pushTx({ type: "out", amount: fee, label: note || t(kind === "deposit" ? "Dépôt" : kind === "withdraw" ? "Retrait" : "Virement"), cat: "Frais bancaires / mobile", method: ac.name }); }
    notify(t("Mouvement enregistré ✅"));
  };
  const saveAcct = (a, oldName) => {
    setAccts((l) => (l.some((x) => x.id === a.id) ? l.map((x) => (x.id === a.id ? a : x)) : [...l, a]));
    if (oldName && oldName !== a.name) { setTxs((l) => l.map((x) => (x.method === oldName ? { ...x, method: a.name } : x))); setSales((l) => l.map((x) => (x.method === oldName ? { ...x, method: a.name } : x))); }
    notify(t("Compte enregistré ✅"));
  };

  /* Registres */
  const nextNo = (prefix) => { const n = (cnt[prefix] || 0) + 1; setCnt((c) => ({ ...c, [prefix]: n })); return `${prefix}-${today().slice(0, 4)}-${String(n).padStart(4, "0")}`; };
  const regAdd = (key, item) => setRegs((r) => ({ ...r, [key]: [item, ...(r[key] || [])] }));
  const regUpdate = (key, item) => setRegs((r) => ({ ...r, [key]: (r[key] || []).map((x) => (x.id === item.id ? item : x)) }));
  const regDel = (key, id) => setRegs((r) => ({ ...r, [key]: (r[key] || []).filter((x) => x.id !== id) }));
  const data = { cfg, txs, sales, products, suppliers, employees, events, clients, sub, accts, moves, regs };
  const regSave = (key, item, isNew) => {
    const spec = REG[key];
    if (!isNew) return regUpdate(key, item);
    const full = { ...item, id: uid() }; if (spec.prefix) full.no = nextNo(spec.prefix);
    regAdd(key, full);
    if (spec.onCreate) spec.onCreate(full, api, data);
    notify(t("Enregistré ✅"));
  };
  const cmdToBc = (it) => {
    regAdd("bc", { id: uid(), no: nextNo("BC"), supplierId: it.supplierId, pid: it.pid, qty: it.qty, cost: it.cost, date: today(), status: "À envoyer" });
    regUpdate("commandes", { ...it, status: "Commandé" }); notify(t("Bon de commande créé ✅"));
  };
  const receiveBc = (it) => {
    stockAdd(it.pid, it.qty);
    regAdd("rec", { id: uid(), no: nextNo("BR"), supplierId: it.supplierId, pid: it.pid, qty: it.qty, date: today(), ref: it.no });
    regUpdate("bc", { ...it, status: "Reçu" }); notify(t("Stock mis à jour ✅"));
  };
  const payFf = (it) => { const s = suppliers.find((x) => x.id === it.supplierId); if (s) paySupplier(s, it.amount); regUpdate("ff", { ...it, status: "Payée" }); };
  const distribute = ({ pid, from, to, qty, note }) => {
    setProducts((ps) => ps.map((p) => {
      if (p.id !== pid) return p; const dep = { ...(p.dep || {}) };
      if (from !== "main") dep[from] = (dep[from] || 0) - qty; if (to !== "main") dep[to] = (dep[to] || 0) + qty; return { ...p, dep };
    }));
    regAdd("dist", { id: uid(), date: today(), pid, from, to, qty, note }); notify(t("Distribution enregistrée ✅"));
  };

  /* Documents clients */
  const docSave = (doc) => {
    if (doc.id) return regUpdate(doc.type, doc);
    regAdd(doc.type, { ...doc, id: uid(), no: nextNo(doc.type === "devis" ? "DV" : "FA"), date: today(), status: "Brouillon" }); notify(t("Document enregistré ✅"));
  };
  const docStatus = (doc, status) => regUpdate(doc.type, { ...doc, status });
  const docDelete = (doc) => regDel(doc.type, doc.id);
  const docToInvoice = (dv) => {
    const no = nextNo("FA");
    regAdd("facture", { ...dv, id: uid(), type: "facture", no, date: today(), status: "Brouillon", fromDevis: dv.no, due: ymd(addDays(15)) });
    regUpdate("devis", { ...dv, status: "Accepté", invoiceNo: no }); notify(t("Facture créée ✅")); setTab("factures");
  };
  const docIssue = (doc, mode, method) => {
    const tot = docTotals(doc); const pts = Math.floor(tot.ttc / 1000);
    let cid = doc.clientId;
    if (mode === "credit") {
      if (cid) setClients((l) => l.map((x) => (x.id === cid ? { ...x, debt: x.debt + tot.ttc, points: (x.points || 0) + pts } : x)));
      else { cid = uid(); setClients((l) => [...l, { id: cid, name: doc.client, phone: doc.clientPhone || "", debt: tot.ttc, points: pts }]); }
      led({ j: "VT", lib: `${t("Facture")} ${doc.no} – ${doc.client}`, l: [["411", tot.ttc, 0], [saleAccount, 0, tot.ht], ["443", 0, tot.tva]] });
      regUpdate("facture", { ...doc, clientId: cid, status: "À encaisser" });
    } else {
      pushTx({ type: "in", amount: tot.ttc, tva: tot.tva, label: "", ref: { k: "Facture", name: `${doc.no} – ${doc.client}` }, cat: "Vente", method });
      if (cid) setClients((l) => l.map((x) => (x.id === cid ? { ...x, points: (x.points || 0) + pts } : x)));
      regUpdate("facture", { ...doc, status: "Payée", paidWith: method });
    }
    notify(t("Facture émise ✅"));
  };
  const docPay = (doc, method) => {
    const tot = docTotals(doc); const c = clients.find((x) => x.id === doc.clientId);
    if (c) collect(c, tot.ttc, method); else pushTx({ type: "in", amount: tot.ttc, label: "", ref: { k: "Encaissement", name: doc.client }, cat: "Encaissement client", method });
    regUpdate("facture", { ...doc, status: "Payée", paidWith: method });
  };

  const api = {
    open: setSheet, close, notify, pushTx, led, stockAdd, addDebt, reduceDebt, paySupplier, collect, regSave, regUpdate, regDel, cmdToBc, receiveBc, payFf, distribute,
    docStatus, docDelete, docToInvoice, docIssue, docPay,
    usePoints: (c, n) => { setClients((l) => l.map((x) => (x.id === c.id ? { ...x, points: Math.max(0, (x.points || 0) - n) } : x))); notify(t("Points utilisés ✅")); },
    collectSheet: (c) => setSheet({ k: "amount", title: `${t("Encaisser")} – ${c.name}`, hint: t("Il vous doit {amt}. Le montant entre en caisse.", { amt: `${fmt(c.debt)} ${cfg.cur}` }), cta: t("Encaisser"), color: C.green, onSubmit: (a) => collect(c, a) }),
    paySheet: (s) => setSheet({ k: "amount", title: `${t("Payer")} – ${s.name}`, hint: t("Reste à payer : {amt}. Le paiement sort de la caisse.", { amt: `${fmt(s.debt)} ${cfg.cur}` }), cta: t("Payer"), color: C.green, onSubmit: (a) => paySupplier(s, a) }),
  };

  /* Navigation et droits */
  const isAdmin = session?.role === "admin";
  const st = subStatus(sub);
  const expired = st.s === "expired";
  const emp = session?.role === "emp" ? employees.find((e) => e.id === session.id) : null;
  const everyone = ["perso", "guide"];
  const adminAll = [...TOP, ...MODS].map((m) => m.k);
  const empAllowed = [...(emp?.perms || DEFAULT_EMP_PERMS), ...everyone];
  const allowed = expired ? (isAdmin ? ["abonnement"] : []) : isAdmin ? adminAll : empAllowed;
  const cur = allowed.includes(tab) ? tab : allowed.includes("dash") ? "dash" : allowed[0] || "dash";
  const hidden = pref.hidden || [];
  const go = (k) => {
    const m = modOf(k); setDrawer(false);
    if (m && m.act === "sale") return setSheet({ k: "sale" });
    setTab(k);
  };
  const favs = (pref.favs && pref.favs.length ? pref.favs : isAdmin ? DEFAULT_FAVS : empAllowed.filter((k) => !everyone.includes(k)).slice(0, 4)).filter((k) => allowed.includes(k)).slice(0, 4);
  const setPref = (patch) => setPrefs((p) => ({ ...p, [uKey]: { ...(p[uKey] || {}), ...patch } }));
  const onLangPick = (k) => { setLangState(k); setPref({ lang: k }); };
  const usedCodes = [adminCode, ...employees.map((e) => e.code)];
  const kindInfo = KINDS.find((k) => k.k === cfg.kind);
  const menuProps = { cfg, isAdmin, name: session?.name, allowed, hidden, tab: cur, go, onLock: lock, onClose: () => setDrawer(false), wide, openG, setOpenG };

  if (!loaded) return wrap(<div className="min-h-screen flex items-center justify-center" style={authBg}><Logo /></div>);
  if (phase === "setup") return wrap(<Setup lang={lang} onLang={setLangState} onDone={finishSetup} />);
  if (phase === "lock") return wrap(<LockScreen biz={cfg.biz} lang={lang} onLang={setLangState} onCode={unlock} fails={fails} blockedUntil={blockedUntil} />);

  const back = () => setTab("dash");
  const view = () => {
    if (expired && !isAdmin) return (
      <div className="px-6 py-16 text-center"><p className="text-4xl mb-3">⛔</p><p className="font-bold" style={{ color: C.ink }}>{t("Abonnement expiré")}</p><p className="text-sm mt-2" style={{ color: C.muted }}>{t("Demandez au propriétaire de renouveler l'abonnement.")}</p></div>
    );
    switch (cur) {
      case "dash": return <Dashboard d={data} go={go} open={setSheet} />;
      case "ia": return <AIView d={data} mode="ia" />;
      case "pilotage": return <AIView d={data} mode="pilotage" />;
      case "ventes": return <Ventes d={data} open={setSheet} />;
      case "clients": return <Clients d={data} open={setSheet} back={back}
        onPay={(c) => api.collectSheet(c)} onDel={(id) => setClients((a) => a.filter((x) => x.id !== id))} />;
      case "historique": return <Historique d={data} open={setSheet} />;
      case "devis": return <DocView d={data} api={api} type="devis" />;
      case "factures": return <DocView d={data} api={api} type="facture" />;
      case "fidelite": return <Fidelite d={data} api={api} />;
      case "depots": return <DepotsView d={data} api={api} />;
      case "packs": return <PacksView d={data} api={api} />;
      case "distribution": return <DistView d={data} api={api} />;
      case "fournisseurs": return <Fournisseurs d={data} open={setSheet} back={back}
        onDebt={(s) => setSheet({ k: "amount", title: `${t("Achat à crédit")} – ${s.name}`, hint: t("Ce montant s'ajoute à ce que vous devez au fournisseur."), cta: t("Ajouter la dette"), color: C.blue, onSubmit: (a) => addDebt(s, a) })}
        onPay={api.paySheet} onDel={(id) => setSuppliers((a) => a.filter((x) => x.id !== id))} />;
      case "commandes": case "bc": case "rec": case "ff": case "rf": case "contrats": case "temps": case "absences": return <RegView spec={REG[cur]} d={data} api={api} />;
      case "comptes": return <Comptes d={data} api={api} />;
      case "caisse": return <Caisse d={data} open={setSheet} />;
      case "creances": return <Creances d={data} api={api} />;
      case "dettes": return <Dettes d={data} api={api} />;
      case "compta": return <Compta d={data} api={api} />;
      case "salaries": return <Salaries d={data} open={setSheet} back={back} onPay={(e) => setSheet({ k: "pay", emp: e })} />;
      case "paie": return <Paie d={data} api={api} />;
      case "utilisateurs": return <Utilisateurs d={data} api={api} />;
      case "agenda": return <Agenda d={data} open={setSheet} onToggle={(id) => setEvents((a) => a.map((e) => (e.id === id ? { ...e, done: !e.done } : e)))} onDel={(id) => setEvents((a) => a.filter((e) => e.id !== id))} />;
      case "rapports": return <Rapports d={data} open={setSheet} back={back} />;
      case "abonnement": return <Abonnement d={data} onActivate={activate} deviceId={deviceId} forced={expired} />;
      case "createur": return isAdmin ? <CreatorDashboard d={data} deviceId={deviceId} /> : null;
      case "parametres": return <SettingsView d={data} lang={lang} onLang={onLangPick} back={back} onSave={saveSettings} onReset={resetAll} usedCodes={employees.map((e) => e.code)} />;
      case "perso": return <Perso pref={pref} setPref={setPref} allowed={allowed} lang={lang} onLang={onLangPick} />;
      case "guide": return <Guide />;
      default: return null;
    }
  };
  const payEmp = sheet?.k === "pay" ? employees.find((e) => e.id === sheet.emp.id) || sheet.emp : null;
  const payNet = payEmp ? netPay(data, payEmp, mk) : null;

  return wrap(
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif" }}>
      {wide && !expired && <aside className="fixed top-0 bottom-0 z-30" style={{ insetInlineStart: 0 }}><SideMenu {...menuProps} /></aside>}
      {wide && expired && isAdmin && <aside className="fixed top-0 bottom-0 z-30" style={{ insetInlineStart: 0 }}><SideMenu {...menuProps} /></aside>}
      <div className={`${wide ? "max-w-2xl" : "max-w-md"} mx-auto min-h-screen relative`} style={{ paddingBottom: 96, ...(wide ? { marginInlineStart: `max(300px, calc(50% - 21rem + 150px))` } : {}) }}>
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3" style={{ background: "rgba(242,247,244,.92)", backdropFilter: "blur(8px)" }}>
          <div className="flex items-center gap-2 min-w-0">
            {!wide && <button onClick={() => setDrawer(true)} className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.navy }} aria-label="menu"><Menu size={20} color="#fff" /></button>}
            <span className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0" style={{ background: C.gold }}>{kindInfo?.e}</span>
            <div className="min-w-0"><p className="font-extrabold leading-tight truncate" style={{ color: C.ink }}>{cfg.biz}</p><p className="text-xs truncate" style={{ color: C.muted }}>{isAdmin ? t("Propriétaire") : `${t("Salarié")} · ${session.name}`}</p></div>
          </div>
          <button onClick={lock} className="flex items-center gap-1 px-3 py-2 rounded-full text-sm font-semibold shrink-0" style={{ background: C.navy, color: "#fff" }}><Lock size={14} /> {t("Verrouiller")}</button>
        </div>
        {view()}
      </div>

      {!expired && !wide && (
        <div className="fixed bottom-0 left-0 right-0 z-40">
          <div className="max-w-md mx-auto flex px-2 pt-2 pb-3 rounded-t-3xl" style={{ background: "#fff", boxShadow: "0 -6px 24px rgba(20,40,60,.1)" }}>
            {[...favs.map((k) => modOf(k)).filter(Boolean), { k: "__menu", l: "Menu", i: Menu }].map((n) => {
              const on = n.k === "__menu" ? false : cur === n.k; const Icon = n.i;
              return (
                <button key={n.k} onClick={() => (n.k === "__menu" ? setDrawer(true) : go(n.k))} className="flex-1 flex flex-col items-center gap-1 py-1 min-w-0">
                  <span className="px-4 py-1 rounded-full transition" style={{ background: on ? C.green : "transparent", color: on ? "#fff" : C.muted }}><Icon size={20} /></span>
                  <span className="text-xs font-semibold truncate max-w-full" style={{ color: on ? C.green : C.muted }}>{t(n.k === "dash" ? "Accueil" : n.k === "vendre" ? "Vendre" : n.k === "comptes" ? "Comptes" : n.l)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {drawer && !wide && (
        <div className="fixed inset-0 z-50 flex" style={{ background: "rgba(20,40,60,.55)" }} onClick={() => setDrawer(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full"><SideMenu {...menuProps} /></div>
        </div>
      )}

      {toast && <div className="fixed left-1/2 z-[60] px-4 py-3 rounded-full text-sm font-semibold text-white" style={{ bottom: 110, transform: "translateX(-50%)", background: C.navy, boxShadow: "0 8px 24px rgba(0,0,0,.25)" }}>{toast}</div>}

      {sheet?.k === "sale" && <SaleSheet products={products} clients={clients} cur={cfg.cur} onClose={close} onSubmit={sell} />}
      {sheet?.k === "tx" && <TxSheet type={sheet.type} cur={cfg.cur} onClose={close} onSubmit={(x) => { pushTx(x); notify(t("Opération enregistrée ✅")); }} />}
      {sheet?.k === "product" && <ProductSheet item={sheet.item} kind={cfg.kind} cur={cfg.cur} onClose={close} onSave={saveProduct} onDelete={(id) => setProducts((a) => a.filter((x) => x.id !== id))} />}
      {sheet?.k === "supplier" && <PartySheet title={t("Nouveau fournisseur")} askProduct onClose={close} onSave={(s) => { setSuppliers((a) => [...a, s]); notify(t("Fournisseur ajouté ✅")); }} />}
      {sheet?.k === "client" && <PartySheet title={t("Nouveau client")} onClose={close} onSave={(c) => { setClients((a) => [...a, c]); notify(t("Client ajouté ✅")); }} />}
      {sheet?.k === "amount" && <AmountSheet title={sheet.title} hint={sheet.hint} cta={sheet.cta} color={sheet.color} label={sheet.label} cur={cfg.cur} onClose={close} onSubmit={sheet.onSubmit} />}
      {sheet?.k === "employee" && <EmployeeSheet item={sheet.item} cur={cfg.cur} usedCodes={usedCodes} onClose={close} onSave={saveEmployee} onDelete={(id) => setEmployees((a) => a.filter((x) => x.id !== id))} />}
      {sheet?.k === "event" && <EventSheet onClose={close} onSave={(e) => { setEvents((a) => [...a, e]); notify(t("Ajouté à l'agenda ✅")); }} />}
      {sheet?.k === "receipt" && <ReceiptSheet sale={sheet.sale} cfg={cfg} onClose={close} />}
      {sheet?.k === "export" && <ExportSheet name={sheet.name} csv={sheet.csv} onClose={close} />}
      {sheet?.k === "move" && <MoveSheet kind0={sheet.kind} acct0={sheet.acct} accts={accts} bal={balances(accts, cfg, txs, moves)} cur={cfg.cur} onClose={close} onSubmit={addMove} />}
      {sheet?.k === "acct" && <AcctSheet item={sheet.item} cur={cfg.cur} usedNames={accts.map((a) => a.name)} canDelete={sheet.item && sheet.item.id !== "cash" && !txs.some((x) => x.method === sheet.item.name) && !DEFAULT_ACCTS.some((a) => a.id === sheet.item.id)} onClose={close} onSave={saveAcct} onDelete={(id) => setAccts((l) => l.filter((x) => x.id !== id))} />}
      {sheet?.k === "doc" && <DocSheet type={sheet.type} item={sheet.item} cfg={cfg} clients={clients} products={products} onClose={close} onSave={docSave} />}
      {sheet?.k === "docview" && (() => { const doc = (regs[sheet.type] || []).find((x) => x.id === sheet.id); return doc ? <DocPreview doc={doc} cfg={cfg} accts={accts} onClose={close} api={api} /> : null; })()}
      {sheet?.k === "reg" && <RegSheet spec={REG[sheet.spec]} item={sheet.item} d={data} api={api} onClose={close} />}
      {sheet?.k === "depot" && <DepotSheet item={sheet.item} empty={!sheet.item || !products.some((p) => ((p.dep || {})[sheet.item.id] || 0) > 0)} onClose={close} onSave={(x) => (regs.depots.some((y) => y.id === x.id) ? regUpdate("depots", x) : regAdd("depots", x))} onDelete={(id) => regDel("depots", id)} />}
      {sheet?.k === "pack" && <PackSheet item={sheet.item} products={products} cur={cfg.cur} onClose={close} onSave={(x) => (regs.packs.some((y) => y.id === x.id) ? regUpdate("packs", x) : regAdd("packs", x))} onDelete={(id) => regDel("packs", id)} />}
      {sheet?.k === "packsell" && <PackSellSheet pack={sheet.pack} products={products} clients={clients} cur={cfg.cur} onClose={close} onSubmit={sellPack} />}
      {sheet?.k === "manual" && <ManualEntrySheet cur={cfg.cur} onClose={close} onSave={(e) => { led({ ...e, auto: false }); notify(t("Écriture enregistrée ✅")); }} />}
      {sheet?.k === "pay" && payEmp && <AmountSheet title={`${t("Payer")} – ${payEmp.name}`} hint={payNet.days ? t("Net après {n} jour(s) d'absence injustifiée : {amt}", { n: payNet.days, amt: `${fmt(payNet.net)} ${cfg.cur}` }) : t("Salaire de base : {amt}", { amt: `${fmt(payEmp.salary)} ${cfg.cur}` })} init={payNet.net} cta={t("Payer le salaire")} color={C.green} cur={cfg.cur} onClose={close} onSubmit={(a) => paySalary(payEmp, a)} />}
    </div>
  );
}
