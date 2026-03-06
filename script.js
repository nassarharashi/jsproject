// =========================================
//  البطاقة التعريفية
// =========================================

function showCard() {

  // var / let / const
  const name  = document.getElementById("name").value.trim();   // string
  let   age   = Number(document.getElementById("age").value);   // number
  var   adult = age >= 18;                                       // boolean
  let   score = null;                                            // null
  var   extra;                                                   // undefined

  // التحقق
  if (!name || !age) {
    document.getElementById("cardResult").innerHTML =
      '<p class="error">الرجاء ادخال الاسم والعمر</p>';
    return;
  }

  // معاملات الاسناد
  let pts = 0;
  pts += 10;   // 10
  pts -= 5;    // 5
  pts *= 3;    // 15
  pts /= 3;    // 5
  pts %= 4;    // 1
  console.log("النتيجة بعد معاملات الاسناد:", pts);


  const msg1 = "مرحبا " + name + "!";
  const msg2 = `اسمك ${name} وعمرك ${age} سنة`;

  // console.log
  console.log("الاسم:", name,  "| النوع:", typeof name);
  console.log("العمر:", age,   "| النوع:", typeof age);
  console.log("بالغ:", adult,  "| النوع:", typeof adult);
  console.log("score:", score, "| النوع:", typeof score);
  console.log("extra:", extra, "| النوع:", typeof extra);
  console.log(msg1);
  console.log(msg2);

  // عرض النتيجة
  document.getElementById("cardResult").innerHTML =
    row("الاسم",    name) +
    row("العمر",    age + " سنة") +
    row("بالغ؟",   adult ? "نعم" : "لا") +
    row("الرسالة", msg2);
}



//  العمليات الحسابية

function calculate() {

  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);

  if (document.getElementById("num1").value === "" ||
      document.getElementById("num2").value === "") {
    document.getElementById("calcResult").innerHTML =
      '<p class="error">الرجاء ادخال الرقمين</p>';
    return;
  }

  // المعاملات الحسابية
  const add = a + b;
  const sub = a - b;
  const mul = a * b;
  const div = b !== 0 ? a / b : "لا يمكن القسمة على صفر";
  const mod = b !== 0 ? a % b : "لا يمكن القسمة على صفر";
  const pow = a ** b;

  // معاملات المقارنة
  const eq  = a == b;
  const neq = a != b;
  const gt  = a > b;
  const lt  = a < b;

  // المعاملات المنطقية
  const both = a > 0 && b > 0;
  const any  = a > 0 || b > 0;
  const notA = !(a > 0);

  // console.log
  console.log("====== الحسابية ======");
  console.log(a + " + " + b + " =", add);
  console.log(a + " - " + b + " =", sub);
  console.log(a + " * " + b + " =", mul);
  console.log(a + " / " + b + " =", div);
  console.log(a + " % " + b + " =", mod);
  console.log(a + " ** " + b + " =", pow);
  console.log("====== المقارنة ======");
  console.log(a + " == " + b, eq);
  console.log(a + " != " + b, neq);
  console.log(a + " > "  + b, gt);
  console.log(a + " < "  + b, lt);
  console.log("====== المنطقية ======");
  console.log("كلاهما موجب (&&):", both);
  console.log("احدهما موجب (||):", any);
  console.log("!(" + a + " > 0) :", notA);

  // عرض النتائج
  document.getElementById("calcResult").innerHTML =
    row(a + " + "  + b,          add)  +
    row(a + " - "  + b,          sub)  +
    row(a + " * "  + b,          mul)  +
    row(a + " / "  + b,          div)  +
    row(a + " % "  + b,          mod)  +
    row(a + " ** " + b,          pow)  +
    row(a + " == " + b,          eq)   +
    row(a + " != " + b,          neq)  +
    row(a + " > "  + b,          gt)   +
    row(a + " < "  + b,          lt)   +
    row("كلاهما موجب (&&)",      both) +
    row("احدهما موجب (||)",      any)  +
    row("!(" + a + " > 0)",      notA);
}




function row(label, value) {
  return '<div class="info-row">' +
           '<span class="lbl">' + label + '</span>' +
           '<span class="val">' + value + '</span>' +
         '</div>';
}


// =========================================
//  محول الحرارة
// =========================================

function convertTemp() {

  // const / let — قراءة القيم
  const tempInput = document.getElementById("temp").value.trim();  // string
  const unit      = document.getElementById("unit").value;          // string

  // Input Guard — التحقق من الادخال
  if (tempInput === "") {
    document.getElementById("tempResult").innerHTML =
      '<p class="error">الرجاء ادخال درجة الحرارة</p>';
    return;
  }

  if (isNaN(tempInput)) {
    document.getElementById("tempResult").innerHTML =
      '<p class="error">القيمة المدخلة ليست رقماً</p>';
    return;
  }

  let temp = Number(tempInput);  // number

  // typeof
  console.log("tempInput:", tempInput, "| typeof:", typeof tempInput);
  console.log("temp:",      temp,      "| typeof:", typeof temp);
  console.log("unit:",      unit,      "| typeof:", typeof unit);

  // العملية الحسابية
  let result;
  let fromUnit;
  let toUnit;

  if (unit === "C") {
    // مئوية -> فهرنهايت: (C * 9/5) + 32
    result   = (temp * 9 / 5) + 32;
    fromUnit = "مئوية";
    toUnit   = "فهرنهايت";
  } else {
    // فهرنهايت -> مئوية: (F - 32) * 5/9
    result   = (temp - 32) * 5 / 9;
    fromUnit = "فهرنهايت";
    toUnit   = "مئوية";
  }

  // تقريب لخانتين عشريتين
  let rounded = Math.round(result * 100) / 100;

  // معاملات المقارنة + المنطقية
  const isFreezing = temp <= 0  && unit === "C";   // && تجمد؟
  const isBoiling  = temp >= 100 && unit === "C";  // && غليان؟
  const isHot      = temp > 35  || rounded > 95;   // || حار؟
  const isNegative = temp < 0;                      // سالب؟
  const notZero    = temp !== 0;                    // != صفر؟

  // console.log
  console.log("====== محول الحرارة ======");
  console.log("الادخال:", temp, fromUnit);
  console.log("النتيجة:", rounded, toUnit);
  console.log("تجمد؟ (<=0 && مئوية):", isFreezing);
  console.log("غليان؟ (>=100 && مئوية):", isBoiling);
  console.log("حار؟ (>35 || >95F):", isHot);
  console.log("سالب؟:", isNegative);
  console.log("!= صفر؟:", notZero);

  // السلاسل النصية
  const msg1 = temp + " درجة " + fromUnit + " = " + rounded + " درجة " + toUnit;
  const msg2 = `${temp}° ${fromUnit} → ${rounded}° ${toUnit}`;
  console.log("تسلسل (+)      :", msg1);
  console.log("Template Literal:", msg2);

  // وصف الحالة
  let status = "عادية";
  if (isNegative) status = "تحت الصفر";
  if (isFreezing) status = "تجمد";
  if (isHot)      status = "حار جداً";
  if (isBoiling)  status = "غليان";

  // عرض النتائج
  document.getElementById("tempResult").innerHTML =
    row("الادخال", temp + "° " + fromUnit) +
    row("النتيجة", rounded + "° " + toUnit);
}
