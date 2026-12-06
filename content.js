window.COURSE = {
  "version": 1,
  "lessons": [
    {
      "id": "d1",
      "category": "Törəmə",
      "title": "Törəmə nədir?",
      "description": "Törəmə funksiyanın dəyişmə sürətidir. Həndəsi mənası toxunanın bucaq əmsalı, fiziki mənası isə ani sürətdir.",
      "formula": "f′(x) = lim (f(x+h) − f(x))/h, h → 0",
      "steps": [
        "Funksiyanın artımını tap: Δy = f(x+h) − f(x).",
        "Artımı h-ə böl.",
        "h sıfra yaxınlaşanda limiti tap."
      ],
      "example": [
        "f(x)=x²",
        "Δy=(x+h)²−x²=2xh+h²",
        "Δy/h=2x+h",
        "f′(x)=2x"
      ],
      "source": "Mühazirə 7, s. 1–4",
      "refs": [
        "derivative.pdf"
      ]
    },
    {
      "id": "d2",
      "category": "Törəmə",
      "title": "Əsas törəmə qaydaları",
      "description": "Qüvvət, sabit, cəm, hasil və nisbət qaydalarını öyrən.",
      "formula": "(C)′=0; (xⁿ)′=nxⁿ⁻¹; (uv)′=u′v+uv′; (u/v)′=(u′v−uv′)/v²",
      "steps": [
        "Hər toplananın törəməsini ayrıca tap.",
        "Hasil və nisbətdə uyğun qaydanı seç.",
        "Sabit əmsalı saxla."
      ],
      "example": [
        "y=3x⁴−5x+7",
        "y′=3·4x³−5·1+0",
        "y′=12x³−5"
      ],
      "source": "Mühazirə 7; Mühazirə 16, s. 1–2",
      "refs": [
        "derivative.pdf",
        "lectures.pdf",
        "photo-31.jpg"
      ]
    },
    {
      "id": "d3",
      "category": "Törəmə",
      "title": "Triqonometrik və mürəkkəb funksiyalar",
      "description": "Mürəkkəb funksiyada xarici törəməni daxili funksiyanın törəməsinə vur.",
      "formula": "(sin x)′=cos x; (cos x)′=−sin x; (tg x)′=1/cos²x; (ctg x)′=−1/sin²x; (f(g(x)))′=f′(g(x))g′(x)",
      "steps": [
        "Daxili funksiyanı müəyyən et.",
        "Xarici funksiyanın törəməsini yaz.",
        "Daxili funksiyanın törəməsinə vur."
      ],
      "example": [
        "y=sin(x²)",
        "u=x²; u′=2x",
        "y′=cos(x²)·2x"
      ],
      "source": "Mühazirə 16, PDF s. 3–4",
      "refs": [
        "lectures.pdf",
        "photo-23.jpg"
      ]
    },
    {
      "id": "d4",
      "category": "Törəmə",
      "title": "Loqarifm, üstlü və tərs triqonometrik funksiyalar",
      "description": "Törəmədə daxili funksiyanın törəməsini unutma.",
      "formula": "(ln x)′=1/x; (eˣ)′=eˣ; (arctg x)′=1/(1+x²); (arcsin x)′=1/√(1−x²)",
      "steps": [
        "Funksiyanın növünü seç.",
        "Düsturu tətbiq et.",
        "Mürəkkəbdirsə daxili törəməyə vur."
      ],
      "example": [
        "y=arctg(√(6x−1))",
        "u′=3/√(6x−1)",
        "y′=3/[√(6x−1)·6x]=1/[2x√(6x−1)]"
      ],
      "source": "Mühazirə 16; kollokvium №18",
      "refs": [
        "lectures.pdf",
        "colloquium.pdf",
        "photo-22.jpg"
      ]
    },
    {
      "id": "d5",
      "category": "Törəmə",
      "title": "Toxunan, sürət və təcil",
      "description": "Toxunanın meyli f′(x₀)-dır. S(t) mövqedirsə sürət S′(t), təcil S″(t)-dir.",
      "formula": "y=f(x₀)+f′(x₀)(x−x₀); v=S′(t); a=S″(t)",
      "steps": [
        "Nöqtədə funksiyanın qiymətini tap.",
        "Törəməni tap və həmin nöqtədə hesabla.",
        "Toxunan düsturunda yerinə yaz."
      ],
      "example": [
        "f(x)=x², x₀=2",
        "f(2)=4; f′(2)=4",
        "y=4+4(x−2)=4x−4"
      ],
      "source": "Mühazirə 7, s. 2–3",
      "refs": [
        "derivative.pdf"
      ]
    },
    {
      "id": "i1",
      "category": "İnteqral",
      "title": "Qeyri-müəyyən inteqral",
      "description": "İnteqral törəmənin tərs əməlidir. F′(x)=f(x) olarsa F(x) ibtidai funksiyadır.",
      "formula": "∫f(x)dx=F(x)+C; ∫(af+bg)dx=a∫f dx+b∫g dx",
      "steps": [
        "İfadəni sadələşdir.",
        "Hər həddi ayrıca inteqralla.",
        "C sabitini əlavə et və törəmə ilə yoxla."
      ],
      "example": [
        "∫(3x²+2)dx",
        "∫3x²dx+∫2dx",
        "x³+2x+C"
      ],
      "source": "Kollokvium №1–3; inteqral cədvəli",
      "refs": [
        "theory.pdf",
        "photo-27.jpg",
        "lectures.pdf"
      ]
    },
    {
      "id": "i2",
      "category": "İnteqral",
      "title": "Əsas inteqral cədvəli",
      "description": "Ən çox lazım olan inteqralları tanı. Qüvvət qaydasında n≠−1, loqarifmdə x≠0.",
      "formula": "∫xⁿdx=xⁿ⁺¹/(n+1)+C; ∫dx/x=ln|x|+C; ∫eˣdx=eˣ+C; ∫cos x dx=sin x+C; ∫sin x dx=−cos x+C; ∫dx/cos²x=tg x+C; ∫dx/sin²x=−ctg x+C; ∫dx/(1+x²)=arctg x+C",
      "steps": [
        "Qüvvət −1 olduqda loqarifm yaz.",
        "Triqonometrik işarələrə diqqət et.",
        "C-ni unutma."
      ],
      "example": [
        "∫(x−2)/x² dx",
        "∫(1/x−2x⁻²)dx",
        "ln|x|+2/x+C"
      ],
      "source": "Kollokvium №21; əlyazma cədvəl",
      "refs": [
        "colloquium.pdf",
        "photo-27.jpg",
        "photo-21.jpg"
      ]
    },
    {
      "id": "i3",
      "category": "İnteqral",
      "title": "Dəyişənin əvəz edilməsi",
      "description": "Daxili funksiya və onun törəməsi inteqralda görünürsə əvəzetmə üsulu rahatdır.",
      "formula": "u=g(x); du=g′(x)dx; ∫f(g(x))g′(x)dx=∫f(u)du",
      "steps": [
        "u seç.",
        "du ifadəsini tap.",
        "İnteqralı u ilə yaz və hesabla.",
        "u-nun yerinə ilkin ifadəni qaytar."
      ],
      "example": [
        "∫e^(cos x) sin x dx",
        "u=cos x; du=−sin x dx",
        "−∫eᵘdu=−eᵘ+C",
        "−e^(cos x)+C"
      ],
      "source": "Kollokvium №25; əlyazma həll",
      "refs": [
        "colloquium.pdf",
        "photo-20.jpg"
      ]
    },
    {
      "id": "i4",
      "category": "İnteqral",
      "title": "Hissə-hissə inteqrallama",
      "description": "Hasilin törəməsindən alınan üsuldur. Bir vuruğun törəməsi sadələşirsə faydalıdır.",
      "formula": "∫u dv=uv−∫v du",
      "steps": [
        "u və dv seç.",
        "du və v-ni tap.",
        "Düsturda yerinə yaz."
      ],
      "example": [
        "∫xeˣ dx",
        "u=x; dv=eˣdx; du=dx; v=eˣ",
        "xeˣ−∫eˣdx",
        "eˣ(x−1)+C"
      ],
      "source": "Kollokvium №2; Mühazirələr 16–30",
      "refs": [
        "theory.pdf",
        "lectures.pdf"
      ]
    },
    {
      "id": "o1",
      "category": "Diferensial tənlik",
      "title": "Diferensial tənlik və tərtib",
      "description": "Axtarılan funksiya törəməsi və ya diferensialı ilə tənlikdə iştirak edirsə diferensial tənlikdir. Ən yüksək törəmənin tərtibi tənliyin tərtibidir.",
      "formula": "F(x,y,y′,…,y⁽ⁿ⁾)=0",
      "steps": [
        "Axtarılan funksiyanı tap.",
        "Ən yüksək törəməni müəyyən et.",
        "Həlli tənlikdə yoxla."
      ],
      "example": [
        "xy′=2y",
        "y=x² götürək; y′=2x",
        "x·2x=2x²=2y; deməli həldir."
      ],
      "source": "Diferensial tənliklər PDF, s. 1–6",
      "refs": [
        "ode.pdf",
        "theory.pdf"
      ]
    },
    {
      "id": "o2",
      "category": "Diferensial tənlik",
      "title": "Törəməsinə görə həll edilmiş tənlik",
      "description": "y′ yalnız x-dən asılıdırsa birbaşa inteqralla.",
      "formula": "y′=f(x) ⇒ y=∫f(x)dx",
      "steps": [
        "y′-ni ayır.",
        "dy=f(x)dx yaz.",
        "İnteqralla."
      ],
      "example": [
        "y′=x³",
        "dy=x³dx",
        "y=x⁴/4+C"
      ],
      "source": "Diferensial tənliklər PDF, s. 7; şəkil 01",
      "refs": [
        "ode.pdf",
        "photo-01.jpg"
      ]
    },
    {
      "id": "o3",
      "category": "Diferensial tənlik",
      "title": "Dəyişənlərinə ayrılmış və ayrıla bilən tənliklər",
      "description": "x-ləri dx tərəfinə, y-ləri dy tərəfinə yığ. Bölmədən əvvəl sıfır olan vuruqları ayrıca yoxla.",
      "formula": "y′=f(x)g(y) ⇒ dy/g(y)=f(x)dx",
      "steps": [
        "dy/dx yaz.",
        "Dəyişənləri ayır.",
        "Hər iki tərəfi inteqralla.",
        "Sabit həlləri və təyin oblastını yoxla."
      ],
      "example": [
        "xy′−y=0",
        "dy/y=dx/x",
        "ln|y|=ln|x|+C",
        "y=Cx (y=0 daxil)"
      ],
      "source": "Kollokvium №5–6; şəkil 02, 03",
      "refs": [
        "ode.pdf",
        "photo-02.jpg",
        "photo-03.jpg"
      ]
    },
    {
      "id": "o4",
      "category": "Diferensial tənlik",
      "title": "Koşi məsələsi — xüsusi həll",
      "description": "Ümumi həlli tapdıqdan sonra başlanğıc şərtdən sabiti hesabla. Həndəsi olaraq verilmiş nöqtədən keçən inteqral əyrisi seçilir.",
      "formula": "y(x₀)=y₀; F(x₀,y₀)=C",
      "steps": [
        "Ümumi həlli tap.",
        "Verilən x₀,y₀ qiymətlərini yerinə yaz.",
        "C-ni hesabla.",
        "Uyğun həlli və intervalı seç."
      ],
      "example": [
        "y′=2x, y(1)=3",
        "y=x²+C",
        "3=1+C ⇒ C=2",
        "y=x²+2"
      ],
      "source": "Diferensial tənliklər PDF, s. 4–5",
      "refs": [
        "ode.pdf",
        "photo-02.jpg"
      ]
    },
    {
      "id": "o5",
      "category": "Diferensial tənlik",
      "title": "Əyrilər ailəsindən tənlik qurmaq",
      "description": "Verilmiş funksiyalar ailəsində ixtiyari C sabitini törəmə alaraq yox et.",
      "formula": "y=Cx³ ⇒ y′=3Cx² ⇒ xy′=3y",
      "steps": [
        "x-ə görə törəmə al.",
        "C-ni ilkin tənlikdən və ya törəmədən ifadə et.",
        "C-ni əvəz et və tənliyi sadələşdir."
      ],
      "example": [
        "y=(x−C)³",
        "y′=3(x−C)²",
        "x−C=∛y",
        "y′=3(∛y)²"
      ],
      "source": "Kollokvium №33–34; şəkil 01",
      "refs": [
        "colloquium.pdf",
        "photo-01.jpg",
        "photo-15.jpg"
      ]
    },
    {
      "id": "o6",
      "category": "Diferensial tənlik",
      "title": "Bircins diferensial tənlik",
      "description": "Sağ tərəf y/x nisbətindən asılıdırsa y=ux əvəzetməsi tətbiq olunur.",
      "formula": "y′=F(y/x); y=ux; y′=u+xu′",
      "steps": [
        "y=ux əvəz et.",
        "u+xu′=F(u) yaz.",
        "xu′=F(u)−u tənliyini ayır.",
        "İnteqralla və u=y/x qaytar."
      ],
      "example": [
        "y′=1+y/x",
        "u+xu′=1+u",
        "du=dx/x",
        "u=ln|x|+C ⇒ y=x(ln|x|+C)"
      ],
      "source": "Kollokvium №8/11; diferensial tənliklər PDF",
      "refs": [
        "ode.pdf",
        "theory.pdf"
      ]
    },
    {
      "id": "o7",
      "category": "Diferensial tənlik",
      "title": "Xətti tənlik — Laqranj üsulu",
      "description": "İxtiyari sabitin variasiyası: əvvəl bircins tənliyi həll et, sonra sabiti funksiyaya çevir.",
      "formula": "y′+p(x)y=q(x); y=C(x)e^(−∫p dx)",
      "steps": [
        "y′+py=0 üçün y=Ce^(−∫p dx) tap.",
        "C əvəzinə C(x) yaz.",
        "C′=qe^(∫p dx) tənliyini inteqralla.",
        "C(x)-i y ifadəsinə qoy."
      ],
      "example": [
        "y′+2xy=2x",
        "y=C(x)e^(−x²)",
        "C′=2xe^(x²) ⇒ C=e^(x²)+C₀",
        "y=1+C₀e^(−x²)"
      ],
      "source": "Kollokvium №9/12; lövhə şəkilləri 06–10",
      "refs": [
        "ode.pdf",
        "photo-06.jpg",
        "photo-09.jpg"
      ]
    },
    {
      "id": "o8",
      "category": "Diferensial tənlik",
      "title": "Xətti tənlik — Bernulli üsulu",
      "description": "Xətti tənlikdə y=uv əvəz etməsi ilə bir vuruğu elə seçirik ki, v′+pv=0 olsun. Bu Bernulli tənliyindən fərqli üsuldur.",
      "formula": "y=uv; y′=u′v+uv′; v′+pv=0; u′v=q",
      "steps": [
        "y=uv yaz.",
        "v′+pv=0 həll et.",
        "u′=q/v inteqralla.",
        "y=uv tap."
      ],
      "example": [
        "y′+2xy=2x",
        "v=e^(−x²)",
        "u′=2xe^(x²) ⇒ u=e^(x²)+C",
        "y=1+Ce^(−x²)"
      ],
      "source": "Kollokvium №10/13; lövhə şəkil 04",
      "refs": [
        "photo-04.jpg",
        "ode.pdf"
      ]
    },
    {
      "id": "o9",
      "category": "Diferensial tənlik",
      "title": "Xətti tənlik — Eyler üsulu",
      "description": "Tənliyi inteqrallayıcı vuruğa vurub sol tərəfi hasilin törəməsi kimi yaz.",
      "formula": "μ=e^(∫p dx); (μy)′=μq; y=(∫μq dx+C)/μ",
      "steps": [
        "p(x)-i müəyyən et.",
        "μ hesabla.",
        "Hər iki tərəfi μ-yə vur.",
        "İnteqralla və μ-yə böl."
      ],
      "example": [
        "y′+2xy=2x",
        "μ=e^(x²)",
        "(ye^(x²))′=2xe^(x²)",
        "ye^(x²)=e^(x²)+C ⇒ y=1+Ce^(−x²)"
      ],
      "source": "Kollokvium №11/14; lövhə şəkil 11",
      "refs": [
        "photo-11.jpg",
        "ode.pdf"
      ]
    },
    {
      "id": "o10",
      "category": "Diferensial tənlik",
      "title": "Bernulli tənliyi",
      "description": "y′+py=qyⁿ, n≠0,1 olduqda z=y^(1−n) əvəz etməsi xətti tənlik yaradır.",
      "formula": "z′+(1−n)pz=(1−n)q",
      "steps": [
        "yⁿ-ə bölməzdən əvvəl y=0 həllini yoxla.",
        "z=y^(1−n) yaz.",
        "Alınan xətti tənliyi həll et.",
        "y-yə qayıt."
      ],
      "example": [
        "y′−xy³=0",
        "dy/y³=x dx",
        "−1/(2y²)=x²/2+C",
        "1/y²=C−x²; ayrıca y=0"
      ],
      "source": "Kollokvium №12 və №31",
      "refs": [
        "ode.pdf",
        "colloquium.pdf",
        "photo-17.jpg"
      ]
    },
    {
      "id": "o11",
      "category": "Diferensial tənlik",
      "title": "Tam diferensial tənlik",
      "description": "Mdx+Ndy=0 tamdırsa M=Fₓ və N=Fᵧ. Sadə əlaqəli oblastda Mᵧ=Nₓ şərti kifayətdir.",
      "formula": "Mᵧ=Nₓ ⇒ F(x,y)=C",
      "steps": [
        "Mᵧ və Nₓ hesabla.",
        "F=∫M dx+h(y) yaz.",
        "Fᵧ=N-dən h(y) tap.",
        "F=C yaz və şərt varsa C-ni hesabla."
      ],
      "example": [
        "(2x−y)dx−xdy=0; y(1)=1",
        "Mᵧ=−1=Nₓ",
        "F=x²−xy+h(y); h′=0",
        "F(1,1)=0 ⇒ x²−xy=0 ⇒ y=x (x≠0)"
      ],
      "source": "Rus dilində tapşırıq №1; kollokvium №13/17",
      "refs": [
        "practice.pdf",
        "ode.pdf"
      ]
    },
    {
      "id": "o12",
      "category": "Diferensial tənlik",
      "title": "İnteqrallayıcı vuruq",
      "description": "Tam olmayan tənliyi uyğun μ ilə vurub tam tənliyə çevirmək mümkündür.",
      "formula": "μ(x)=exp(∫(Mᵧ−Nₓ)/N dx), nisbət yalnız x-dən asılıdırsa",
      "steps": [
        "Mᵧ−Nₓ fərqini tap.",
        "N-ə böl və yalnız x-dən asılı olub-olmadığını yoxla.",
        "μ hesabla, tənliyi vur.",
        "Tam diferensial üsulla həll et."
      ],
      "example": [
        "y dx+2x dy=0",
        "Mᵧ=1; Nₓ=2",
        "μ=x^(−1/2), x>0",
        "F=2√x·y=C"
      ],
      "source": "20 nəzəri sual, №17",
      "refs": [
        "theory.pdf",
        "ode.pdf"
      ]
    },
    {
      "id": "a1",
      "category": "İrəli mövzular",
      "title": "Həndəsi məna və Koşi teoremi",
      "description": "y′=f(x,y) hər nöqtədə inteqral əyrisinin meylini göstərir. f və fᵧ başlanğıc nöqtəsinin ətrafında kəsilməzdirsə lokal həll var və yeganədir.",
      "formula": "y′=f(x,y), y(x₀)=y₀",
      "steps": [
        "Başlanğıc nöqtəni tap.",
        "f və fᵧ-nin kəsilməzliyini yoxla.",
        "Şərtlər ödənirsə lokal yeganəlik nəticəsini yaz."
      ],
      "example": [
        "y′=x+y, y(0)=1",
        "f=x+y, fᵧ=1; hər ikisi kəsilməzdir.",
        "Başlanğıc nöqtə ətrafında yeganə həll var."
      ],
      "source": "20 nəzəri sual №5–6; diferensial tənliklər PDF",
      "refs": [
        "theory.pdf",
        "ode.pdf"
      ]
    },
    {
      "id": "a2",
      "category": "İrəli mövzular",
      "title": "Diferensial tənliyə gətirilən məsələlər",
      "description": "Hərəkət, soyuma və radioaktiv parçalanma kimi proseslər diferensial tənliklə ifadə olunur.",
      "formula": "v=dx/dt; a=d²x/dt²; T′=k(T−Tₐ); m′=−km",
      "steps": [
        "Dəyişən funksiyanı müəyyən et.",
        "Dəyişmə sürətini törəmə ilə ifadə et.",
        "Verilən əlaqəni tənlikdə yaz.",
        "Başlanğıc şərti tətbiq et."
      ],
      "example": [
        "m′=−km, m(0)=m₀",
        "dm/m=−kdt",
        "m=m₀e^(−kt)"
      ],
      "source": "Diferensial tənliklər PDF, s. 2–3",
      "refs": [
        "ode.pdf"
      ]
    },
    {
      "id": "a3",
      "category": "İrəli mövzular",
      "title": "Laqranj və Klero tənlikləri",
      "description": "Laqranj tənliyində p=y′ götürülür; Klero onun xüsusi formasıdır.",
      "formula": "Laqranj: y=xφ(p)+ψ(p); Klero: y=xp+ψ(p)",
      "steps": [
        "p=y′ işarə et.",
        "x-ə görə törəmə al.",
        "Klero üçün (x+ψ′(p))p′=0 al.",
        "p=C ümumi həlli və mümkün zərf həllini ayrıca yoxla."
      ],
      "example": [
        "y=xy′+(y′)²",
        "p=C ⇒ y=Cx+C²",
        "x+2p=0 ⇒ p=−x/2",
        "Məxsusi həll y=−x²/4"
      ],
      "source": "20 nəzəri sual №16",
      "refs": [
        "theory.pdf",
        "ode.pdf"
      ]
    },
    {
      "id": "a4",
      "category": "İrəli mövzular",
      "title": "Yüksəktərtibli tənlik və tərtibin azaldılması",
      "description": "İkinci və daha yüksək törəmələr iştirak edir. y aşkar iştirak etmirsə p=y′ əvəz etməsi tərtibi azalda bilər.",
      "formula": "y″=p′; y′=p; y=∫p dx",
      "steps": [
        "Ən yüksək törəməni tap.",
        "Uyğun əvəz etmə seç.",
        "Aşağı tərtibli tənliyi həll et.",
        "İlkin funksiyanı bərpa et."
      ],
      "example": [
        "y″=6x",
        "y′=3x²+C₁",
        "y=x³+C₁x+C₂"
      ],
      "source": "Kollokvium №14–15; 20 nəzəri sual №18–19",
      "refs": [
        "theory.pdf",
        "ode.pdf"
      ]
    },
    {
      "id": "a5",
      "category": "İrəli mövzular",
      "title": "Sabit əmsallı ikitərtibli xətti bircins tənlik",
      "description": "Xarakteristik tənliyin kökləri ümumi həllin formasını müəyyən edir.",
      "formula": "ay″+by′+cy=0 ⇒ ar²+br+c=0",
      "steps": [
        "Xarakteristik tənliyi qur.",
        "Kökləri hesabla.",
        "Fərqli həqiqi köklər: C₁e^(r₁x)+C₂e^(r₂x).",
        "Təkrar kök: (C₁+C₂x)e^(rx). Kompleks kök α±iβ: e^(αx)(C₁cos βx+C₂sin βx)."
      ],
      "example": [
        "y″−3y′+2y=0",
        "r²−3r+2=0 ⇒ r=1,2",
        "y=C₁eˣ+C₂e^(2x)"
      ],
      "source": "20 nəzəri sual №20",
      "refs": [
        "theory.pdf",
        "ode.pdf"
      ]
    }
  ],
  "questions": [
    {
      "id": "K16",
      "category": "Törəmə",
      "prompt": "y=arctg(tg²x) üçün y′ tap.",
      "answer": "2tg x/[cos²x(1+tg⁴x)]",
      "steps": [
        "u=tg²x",
        "u′=2tg x/cos²x",
        "y′=u′/(1+u²)"
      ],
      "source": "35 suallıq kollokvium №16",
      "lesson": "d4"
    },
    {
      "id": "K17",
      "category": "Törəmə",
      "prompt": "y=√(1−x²)+arcsin x",
      "answer": "(1−x)/√(1−x²)",
      "steps": [
        "Kökün törəməsi −x/√(1−x²)",
        "arcsin törəməsi 1/√(1−x²)",
        "Topla."
      ],
      "source": "35 suallıq kollokvium №17",
      "lesson": "d4"
    },
    {
      "id": "K18",
      "category": "Törəmə",
      "prompt": "y=arctg√(6x−1)",
      "answer": "1/[2x√(6x−1)]",
      "steps": [
        "u=√(6x−1); u′=3/√(6x−1)",
        "1+u²=6x",
        "u′/(1+u²)"
      ],
      "source": "35 suallıq kollokvium №18",
      "lesson": "d4"
    },
    {
      "id": "K19",
      "category": "Törəmə",
      "prompt": "y=tg²x+ln(cos²x)",
      "answer": "2tg x/cos²x−2tg x",
      "steps": [
        "Birinci hədd: 2tg x/cos²x",
        "İkinci hədd: (−2cos x sin x)/cos²x",
        "Topla; nəticə 2tg³x ilə eynidir."
      ],
      "source": "35 suallıq kollokvium №19",
      "lesson": "d3"
    },
    {
      "id": "K20",
      "category": "İnteqral",
      "prompt": "∫(10x⁸+3)/x⁴ dx",
      "answer": "2x⁵−1/x³+C",
      "steps": [
        "İfadəni 10x⁴+3x⁻⁴ kimi yaz.",
        "Qüvvət qaydası ilə inteqralla."
      ],
      "source": "35 suallıq kollokvium №20",
      "lesson": "i2"
    },
    {
      "id": "K21",
      "category": "İnteqral",
      "prompt": "∫(x−2)/x² dx",
      "answer": "ln|x|+2/x+C",
      "steps": [
        "1/x−2x⁻² şəklində yaz.",
        "İki həddi ayrıca inteqralla."
      ],
      "source": "35 suallıq kollokvium №21",
      "lesson": "i2"
    },
    {
      "id": "K22",
      "category": "İnteqral",
      "prompt": "∫cos 2x/(cos²x sin²x) dx",
      "answer": "−ctg x−tg x+C",
      "steps": [
        "cos 2x=cos²x−sin²x",
        "İfadə 1/sin²x−1/cos²x olur.",
        "Cədvəl üzrə inteqralla."
      ],
      "source": "35 suallıq kollokvium №22",
      "lesson": "i2"
    },
    {
      "id": "K23",
      "category": "İnteqral",
      "prompt": "∫cos x/sin⁴x dx",
      "answer": "−1/(3sin³x)+C",
      "steps": [
        "u=sin x, du=cos x dx",
        "∫u⁻⁴du=−u⁻³/3+C"
      ],
      "source": "35 suallıq kollokvium №23",
      "lesson": "i3"
    },
    {
      "id": "K24",
      "category": "İnteqral",
      "prompt": "∫sin x/cos³x dx",
      "answer": "1/(2cos²x)+C",
      "steps": [
        "u=cos x; du=−sin x dx",
        "−∫u⁻³du=1/(2u²)+C"
      ],
      "source": "35 suallıq kollokvium №24",
      "lesson": "i3"
    },
    {
      "id": "K25",
      "category": "İnteqral",
      "prompt": "∫e^(cos x) sin x dx",
      "answer": "−e^(cos x)+C",
      "steps": [
        "u=cos x; du=−sin x dx",
        "−∫eᵘdu=−eᵘ+C"
      ],
      "source": "35 suallıq kollokvium №25",
      "lesson": "i3"
    },
    {
      "id": "K26",
      "category": "Diferensial tənlik",
      "prompt": "eʸdy+(4x³−2x)dx=0",
      "answer": "eʸ+x⁴−x²=C",
      "steps": [
        "eʸdy=(−4x³+2x)dx",
        "eʸ=−x⁴+x²+C",
        "y=ln(C−x⁴+x²), arqument müsbət olduqda."
      ],
      "source": "35 suallıq kollokvium №26",
      "lesson": "o3"
    },
    {
      "id": "K27",
      "category": "Diferensial tənlik",
      "prompt": "xdx+ydy=0",
      "answer": "x²+y²=C",
      "steps": [
        "∫x dx+∫y dy=C₁",
        "x²/2+y²/2=C₁",
        "Sabitin adını dəyiş."
      ],
      "source": "35 suallıq kollokvium №27",
      "lesson": "o3"
    },
    {
      "id": "K28",
      "category": "Diferensial tənlik",
      "prompt": "2y dy=3x² dx",
      "answer": "y²=x³+C",
      "steps": [
        "Hər iki tərəfi inteqralla.",
        "y²=x³+C."
      ],
      "source": "35 suallıq kollokvium №28",
      "lesson": "o3"
    },
    {
      "id": "K29",
      "category": "Diferensial tənlik",
      "prompt": "(eˣ+1)dx=6y⁵dy",
      "answer": "y⁶=eˣ+x+C",
      "steps": [
        "Sol tərəfi inteqralla: eˣ+x",
        "Sağ tərəfi inteqralla: y⁶",
        "Sabit əlavə et."
      ],
      "source": "35 suallıq kollokvium №29",
      "lesson": "o3"
    },
    {
      "id": "K30",
      "category": "Diferensial tənlik",
      "prompt": "(1+x²)dy−2xy dx=0",
      "answer": "y=C(1+x²)",
      "steps": [
        "dy/y=2x dx/(1+x²)",
        "ln|y|=ln(1+x²)+C₁",
        "y=C(1+x²), sıfır həlli daxil."
      ],
      "source": "35 suallıq kollokvium №30",
      "lesson": "o3"
    },
    {
      "id": "K31",
      "category": "Diferensial tənlik",
      "prompt": "y′−xy³=0",
      "answer": "1/y²=C−x²; həmçinin y=0",
      "steps": [
        "dy/y³=x dx",
        "−1/(2y²)=x²/2+C₁",
        "Sabitləri birləşdir; y=0 ayrıca yoxla."
      ],
      "source": "35 suallıq kollokvium №31",
      "lesson": "o10"
    },
    {
      "id": "K32",
      "category": "Diferensial tənlik",
      "prompt": "(1+x²)dx=xy dy; y(2)=1",
      "answer": "y=√(x²+2ln x−3−2ln 2)",
      "steps": [
        "(1/x+x)dx=y dy",
        "ln|x|+x²/2=y²/2+C₁",
        "y²=x²+2ln|x|+C",
        "1=4+2ln 2+C ⇒ C=−3−2ln 2",
        "Müsbət budaq, x>0 və kökaltı müsbət."
      ],
      "source": "35 suallıq kollokvium №32",
      "lesson": "o4"
    },
    {
      "id": "K33",
      "category": "Diferensial tənlik",
      "prompt": "y=e^(Cx) ailəsinin diferensial tənliyini qur.",
      "answer": "xy′=y ln y",
      "steps": [
        "ln y=Cx",
        "y′/y=C",
        "C-ni aradan qaldır: ln y=xy′/y."
      ],
      "source": "35 suallıq kollokvium №33",
      "lesson": "o5"
    },
    {
      "id": "K34",
      "category": "Diferensial tənlik",
      "prompt": "y=Cx³ ailəsinin diferensial tənliyini qur.",
      "answer": "xy′=3y",
      "steps": [
        "y′=3Cx²",
        "xy′=3Cx³",
        "Cx³=y olduğuna görə xy′=3y."
      ],
      "source": "35 suallıq kollokvium №34",
      "lesson": "o5"
    },
    {
      "id": "K35",
      "category": "Diferensial tənlik",
      "prompt": "xy dx+(x+1)dy=0",
      "answer": "y=C(x+1)e^(−x)",
      "steps": [
        "dy/y=−x/(x+1) dx",
        "−x/(x+1)=−1+1/(x+1)",
        "ln|y|=−x+ln|x+1|+C₁",
        "y=C(x+1)e^(−x), x≠−1 intervallarında."
      ],
      "source": "35 suallıq kollokvium №35",
      "lesson": "o3"
    },
    {
      "id": "H01",
      "category": "Diferensial tənlik",
      "prompt": "y=Cx³",
      "answer": "xy′=3y",
      "steps": [
        "Törəmə al: y′=3Cx²",
        "x-ə vur və Cx³=y qoy."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o5"
    },
    {
      "id": "H02",
      "category": "Diferensial tənlik",
      "prompt": "y=(x−C)³",
      "answer": "y′=3(∛y)²",
      "steps": [
        "y′=3(x−C)²",
        "∛y=x−C",
        "Yerinə yaz."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o5"
    },
    {
      "id": "H03",
      "category": "Diferensial tənlik",
      "prompt": "y=sin(x+C)",
      "answer": "(y′)²+y²=1",
      "steps": [
        "y′=cos(x+C)",
        "sin²(x+C)+cos²(x+C)=1"
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o5"
    },
    {
      "id": "H04",
      "category": "Diferensial tənlik",
      "prompt": "x²=y+Cx",
      "answer": "xy′=x²+y",
      "steps": [
        "2x=y′+C",
        "C=2x−y′",
        "x²=y+2x²−xy′ ⇒ xy′=x²+y."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o5"
    },
    {
      "id": "H05",
      "category": "Diferensial tənlik",
      "prompt": "y′=1/cos²x",
      "answer": "y=tg x+C",
      "steps": [
        "dy=dx/cos²x",
        "Cədvəl: ∫dx/cos²x=tg x+C"
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o2"
    },
    {
      "id": "H06",
      "category": "Diferensial tənlik",
      "prompt": "sin²x·y′=−1",
      "answer": "y=ctg x+C",
      "steps": [
        "y′=−1/sin²x",
        "ctg x törəməsi −1/sin²x-dir."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o2"
    },
    {
      "id": "H07",
      "category": "Diferensial tənlik",
      "prompt": "xy′=1",
      "answer": "y=ln|x|+C",
      "steps": [
        "y′=1/x",
        "İnteqralla."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o2"
    },
    {
      "id": "H08",
      "category": "Diferensial tənlik",
      "prompt": "y′=x³",
      "answer": "y=x⁴/4+C",
      "steps": [
        "Qüvvət qaydasını tətbiq et."
      ],
      "source": "Əlyazma şəkil 01",
      "lesson": "o2"
    },
    {
      "id": "H09",
      "category": "Diferensial tənlik",
      "prompt": "xy′−y=0",
      "answer": "y=Cx",
      "steps": [
        "dy/y=dx/x",
        "ln|y|=ln|x|+C₁",
        "y=Cx."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o3"
    },
    {
      "id": "H10",
      "category": "Diferensial tənlik",
      "prompt": "xy′+y=0",
      "answer": "y=C/x",
      "steps": [
        "dy/y=−dx/x",
        "ln|y|=−ln|x|+C₁",
        "y=C/x, x≠0."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o3"
    },
    {
      "id": "H11",
      "category": "Diferensial tənlik",
      "prompt": "x²y′+y=0",
      "answer": "y=Ce^(1/x)",
      "steps": [
        "dy/y=−dx/x²",
        "ln|y|=1/x+C₁",
        "y=Ce^(1/x)."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o3"
    },
    {
      "id": "H12",
      "category": "Diferensial tənlik",
      "prompt": "x+xy+y′(y+xy)=0",
      "answer": "y−ln|1+y|=−x+ln|1+x|+C; y=−1",
      "steps": [
        "x(1+y)+y(1+x)y′=0",
        "y/(1+y)dy=−x/(1+x)dx",
        "İnteqralla; y=−1 ayrıca həldir."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o3"
    },
    {
      "id": "H13",
      "category": "Diferensial tənlik",
      "prompt": "2√x·y′=y; y(4)=1",
      "answer": "y=e^(√x−2)",
      "steps": [
        "dy/y=dx/(2√x)",
        "ln|y|=√x+C₁",
        "y=Ce^(√x); 1=Ce² ⇒ C=e⁻²."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o4"
    },
    {
      "id": "H14",
      "category": "Diferensial tənlik",
      "prompt": "y′=(2y+1)ctg x; y(π/4)=1/2",
      "answer": "y=2sin²x−1/2",
      "steps": [
        "dy/(2y+1)=ctg x dx",
        "ln|2y+1|=2ln|sin x|+C₁",
        "2y+1=Csin²x",
        "2=C/2 ⇒ C=4."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o4"
    },
    {
      "id": "H15",
      "category": "Diferensial tənlik",
      "prompt": "x²y′+y²=0; y(−1)=1",
      "answer": "y=−x",
      "steps": [
        "dy/y²=−dx/x²",
        "−1/y=1/x+C₁",
        "x=−1,y=1 ⇒ C₁=0",
        "y=−x (başlanğıc nöqtəsinin intervalında)."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o4"
    },
    {
      "id": "H16",
      "category": "Diferensial tənlik",
      "prompt": "y²(1+x)dx+x²(1−y)dy=0; y(1)=1",
      "answer": "Verilən başlanğıc şərtlə diferensiallanan y(x) həlli yoxdur.",
      "steps": [
        "Tənliyi x-ə görə yaz: y²(1+x)+x²(1−y)y′=0.",
        "x=1,y=1 qoyduqda 2+0·y′=0 alınır.",
        "Bu mümkün deyil. Başlanğıc şərt olmadan −1/y−ln|y|=1/x−ln|x|+C (x,y≠0), ayrıca y=0."
      ],
      "source": "Əlyazma şəkil 02",
      "lesson": "o4"
    },
    {
      "id": "H17",
      "category": "Diferensial tənlik",
      "prompt": "dx/y=dy/x",
      "answer": "y²−x²=C",
      "steps": [
        "xdx=ydy",
        "x²/2=y²/2+C₁",
        "y²−x²=C."
      ],
      "source": "Əlyazma şəkil 03",
      "lesson": "o3"
    },
    {
      "id": "R1",
      "category": "Diferensial tənlik",
      "prompt": "(2x−y)dx−xdy=0; y(1)=1",
      "answer": "y=x",
      "steps": [
        "Mᵧ=Nₓ=−1",
        "F=x²−xy",
        "F(1,1)=0; y=x (x≠0)."
      ],
      "source": "Rus dilində məsələlər №1",
      "lesson": "o11"
    },
    {
      "id": "R2",
      "category": "Diferensial tənlik",
      "prompt": "2xy dx+(x²+3y²)dy=0; y(1)=1",
      "answer": "x²y+y³=2",
      "steps": [
        "Mᵧ=Nₓ=2x",
        "F=x²y+h(y)",
        "h′=3y² ⇒ h=y³",
        "F(1,1)=2."
      ],
      "source": "Rus dilində məsələlər №2",
      "lesson": "o11"
    },
    {
      "id": "R3.5",
      "category": "Diferensial tənlik",
      "prompt": "y⁴dy=(1−4x³)dx",
      "answer": "y⁵/5=x−x⁴+C",
      "steps": [
        "Hər iki tərəfi inteqralla."
      ],
      "source": "Rus dilində məsələlər №3.5",
      "lesson": "o3"
    },
    {
      "id": "R3.6",
      "category": "Diferensial tənlik",
      "prompt": "dy/y=dx/(x−1)",
      "answer": "y=C(x−1), C≠0",
      "steps": [
        "ln|y|=ln|x−1|+C₁",
        "Verilmiş tənlikdə y≠0, x≠1."
      ],
      "source": "Rus dilində məsələlər №3.6",
      "lesson": "o3"
    },
    {
      "id": "R3.9",
      "category": "Diferensial tənlik",
      "prompt": "1+y′+y+xy′=0",
      "answer": "y=C/(x+1)−1",
      "steps": [
        "(1+x)y′+(1+y)=0",
        "[(1+x)y]′=−1",
        "(1+x)y=−x+C₁",
        "Sabit yenidən adlandırılır."
      ],
      "source": "Rus dilində məsələlər №3.9",
      "lesson": "o3"
    },
    {
      "id": "R3.10",
      "category": "Diferensial tənlik",
      "prompt": "y′=y²cos x; y(0)=1",
      "answer": "y=1/(1−sin x)",
      "steps": [
        "dy/y²=cos x dx",
        "−1/y=sin x+C",
        "C=−1."
      ],
      "source": "Rus dilində məsələlər №3.10",
      "lesson": "o4"
    },
    {
      "id": "R4.2",
      "category": "Diferensial tənlik",
      "prompt": "y′+tg x/ctg y=0; y(π/3)=π/6",
      "answer": "sin y=cos x (lokal y=π/2−x)",
      "steps": [
        "ctg y dy=−tg x dx",
        "ln|sin y|=ln|cos x|+C",
        "Başlanğıc şərtdən sin y=cos x alınır."
      ],
      "source": "Rus dilində məsələlər №4.2",
      "lesson": "o4"
    },
    {
      "id": "R4.3",
      "category": "Diferensial tənlik",
      "prompt": "y dx+ctg x dy=0; y(π/3)=1",
      "answer": "y=2cos x",
      "steps": [
        "dy/y=−tg x dx",
        "y=Ccos x",
        "1=C/2 ⇒ C=2."
      ],
      "source": "Rus dilində məsələlər №4.3",
      "lesson": "o4"
    },
    {
      "id": "R5.1",
      "category": "Diferensial tənlik",
      "prompt": "y′−4xy=0",
      "answer": "y=Ce^(2x²)",
      "steps": [
        "dy/y=4x dx",
        "ln|y|=2x²+C₁."
      ],
      "source": "Rus dilində məsələlər №5.1",
      "lesson": "o3"
    },
    {
      "id": "R5.2",
      "category": "Diferensial tənlik",
      "prompt": "y′−8x²y=0",
      "answer": "y=Ce^(8x³/3)",
      "steps": [
        "dy/y=8x²dx",
        "ln|y|=8x³/3+C₁."
      ],
      "source": "Rus dilində məsələlər №5.2",
      "lesson": "o3"
    },
    {
      "id": "R5.3",
      "category": "Diferensial tənlik",
      "prompt": "y′+tg(2x)y=0",
      "answer": "y=C√|cos 2x|",
      "steps": [
        "dy/y=−tg(2x)dx",
        "ln|y|=½ln|cos 2x|+C₁."
      ],
      "source": "Rus dilində məsələlər №5.3",
      "lesson": "o3"
    },
    {
      "id": "R5.4",
      "category": "Diferensial tənlik",
      "prompt": "y′−(ln x)/x·y=0",
      "answer": "y=Ce^((ln x)²/2), x>0",
      "steps": [
        "dy/y=ln x dx/x",
        "u=ln x; ln|y|=u²/2+C₁."
      ],
      "source": "Rus dilində məsələlər №5.4",
      "lesson": "o3"
    }
  ],
  "quiz": [
    {
      "id": "z1",
      "lesson": "d1",
      "prompt": "Törəmənin həndəsi mənası nədir?",
      "options": [
        "Sahə",
        "Toxunanın bucaq əmsalı",
        "Qövs uzunluğu",
        "İnteqral"
      ],
      "correct": 1,
      "explanation": "Törəmə toxunanın meylini göstərir."
    },
    {
      "id": "z2",
      "lesson": "d2",
      "prompt": "(5x³−4)′ = ?",
      "options": [
        "15x²",
        "5x²",
        "15x³",
        "−4"
      ],
      "correct": 0,
      "explanation": "Sabitin törəməsi sıfırdır."
    },
    {
      "id": "z3",
      "lesson": "d3",
      "prompt": "(sin x²)′ = ?",
      "options": [
        "cos x²",
        "2x sin x²",
        "2x cos x²",
        "−cos x²"
      ],
      "correct": 2,
      "explanation": "Zəncir qaydası: daxili törəmə 2x."
    },
    {
      "id": "z4",
      "lesson": "d4",
      "prompt": "(ln x)′ = ?",
      "options": [
        "ln x",
        "eˣ",
        "x",
        "1/x"
      ],
      "correct": 3,
      "explanation": "Loqarifmin törəmə düsturu."
    },
    {
      "id": "z5",
      "lesson": "d5",
      "prompt": "S=t³ olduqda təcil nədir?",
      "options": [
        "3t²",
        "6t",
        "t³",
        "3t"
      ],
      "correct": 1,
      "explanation": "İkinci törəmə 6t-dir."
    },
    {
      "id": "z6",
      "lesson": "i1",
      "prompt": "İnteqrallamada C nədir?",
      "options": [
        "İxtiyari sabit",
        "Törəmə",
        "Dəyişən",
        "Limit"
      ],
      "correct": 0,
      "explanation": "Törəməsi sıfır olan istənilən sabit."
    },
    {
      "id": "z7",
      "lesson": "i2",
      "prompt": "∫dx/x = ?",
      "options": [
        "x²/2+C",
        "1/x²+C",
        "ln|x|+C",
        "x+C"
      ],
      "correct": 2,
      "explanation": "n=−1 xüsusi haldır."
    },
    {
      "id": "z8",
      "lesson": "i3",
      "prompt": "∫cos x/sin⁴x dx üçün u nə olmalıdır?",
      "options": [
        "cos x",
        "x⁴",
        "tg x",
        "sin x"
      ],
      "correct": 3,
      "explanation": "du=cos x dx."
    },
    {
      "id": "z9",
      "lesson": "i4",
      "prompt": "Hissə-hissə inteqrallama düsturu?",
      "options": [
        "∫u dv=uv−∫v du",
        "∫u dv=uv",
        "∫u dv=u+v",
        "∫u dv=du/dv"
      ],
      "correct": 0,
      "explanation": "Hasilin törəmə qaydasından alınır."
    },
    {
      "id": "z10",
      "lesson": "o1",
      "prompt": "y″+xy′=0 hansı tərtiblidir?",
      "options": [
        "1",
        "2",
        "3",
        "0"
      ],
      "correct": 1,
      "explanation": "Ən yüksək törəmə y″-dir."
    },
    {
      "id": "z11",
      "lesson": "o2",
      "prompt": "y′=x³ üçün ümumi həll?",
      "options": [
        "3x²+C",
        "x³+C",
        "x⁴/4+C",
        "4x³+C"
      ],
      "correct": 2,
      "explanation": "Qüvvət inteqralı."
    },
    {
      "id": "z12",
      "lesson": "o3",
      "prompt": "xy′−y=0 necə ayrılır?",
      "options": [
        "dy=dx",
        "y dy=x dx",
        "dy/y=−dx/x",
        "dy/y=dx/x"
      ],
      "correct": 3,
      "explanation": "y′=y/x olduğuna görə."
    },
    {
      "id": "z13",
      "lesson": "o4",
      "prompt": "y=x²+C, y(1)=3 ⇒ C?",
      "options": [
        "2",
        "3",
        "1",
        "4"
      ],
      "correct": 0,
      "explanation": "3=1+C."
    },
    {
      "id": "z14",
      "lesson": "o5",
      "prompt": "y=Cx³ ailəsinin tənliyi?",
      "options": [
        "y′=3y",
        "xy′=3y",
        "xy′=y",
        "y′=x²"
      ],
      "correct": 1,
      "explanation": "C-ni törəmə ilə yox edirik."
    },
    {
      "id": "z15",
      "lesson": "o6",
      "prompt": "y′=F(y/x) üçün əvəzetmə?",
      "options": [
        "y=x+u",
        "y=eᵘ",
        "y=ux",
        "y=u²"
      ],
      "correct": 2,
      "explanation": "y/x=u."
    },
    {
      "id": "z16",
      "lesson": "o7",
      "prompt": "Laqranj üsulunda nə dəyişir?",
      "options": [
        "x sabit olur",
        "y=0 götürülür",
        "p=0 olur",
        "C sabiti C(x) olur"
      ],
      "correct": 3,
      "explanation": "Sabitin variasiyası."
    },
    {
      "id": "z17",
      "lesson": "o8",
      "prompt": "Bernulli xətti həll üsulunda əvəzetmə?",
      "options": [
        "y=uv",
        "y=u+v",
        "y=u/v",
        "y=x"
      ],
      "correct": 0,
      "explanation": "Hasilin törəməsi istifadə olunur."
    },
    {
      "id": "z18",
      "lesson": "o9",
      "prompt": "y′+py=q üçün inteqrallayıcı vuruq?",
      "options": [
        "p",
        "e^(∫p dx)",
        "q",
        "1/p"
      ],
      "correct": 1,
      "explanation": "Sol tərəfi hasilin törəməsinə çevirir."
    },
    {
      "id": "z19",
      "lesson": "o10",
      "prompt": "Bernulli tənliyində z=?",
      "options": [
        "yⁿ",
        "xy",
        "y^(1−n)",
        "y′"
      ],
      "correct": 2,
      "explanation": "Bu əvəz tənliyi xətti edir."
    },
    {
      "id": "z20",
      "lesson": "o11",
      "prompt": "Tam diferensial şərti?",
      "options": [
        "M=N",
        "Mₓ=Nᵧ",
        "M+N=0",
        "Mᵧ=Nₓ"
      ],
      "correct": 3,
      "explanation": "Qarışıq qismən törəmələr bərabərdir."
    },
    {
      "id": "z21",
      "lesson": "o12",
      "prompt": "İnteqrallayıcı vuruğun məqsədi?",
      "options": [
        "Tənliyi tam etmək",
        "Törəməni silmək",
        "C=0 etmək",
        "x=0 etmək"
      ],
      "correct": 0,
      "explanation": "Uyğun vuruqdan sonra tam diferensial alına bilər."
    },
    {
      "id": "z22",
      "lesson": "a1",
      "prompt": "Koşi məsələsində nə verilir?",
      "options": [
        "Yalnız C",
        "Başlanğıc şərt",
        "Yalnız inteqral",
        "Yalnız tərtib"
      ],
      "correct": 1,
      "explanation": "Verilmiş nöqtədən keçən həll axtarılır."
    },
    {
      "id": "z23",
      "lesson": "a2",
      "prompt": "m′=−km (k>0) nəyi göstərir?",
      "options": [
        "Artım",
        "Sabit kütlə",
        "Eksponensial azalma",
        "Təcil"
      ],
      "correct": 2,
      "explanation": "Kütlə zamanla azalır."
    },
    {
      "id": "z24",
      "lesson": "a3",
      "prompt": "Klero tənliyində p nədir?",
      "options": [
        "x",
        "C",
        "y",
        "y′"
      ],
      "correct": 3,
      "explanation": "p=y′ işarəsi istifadə olunur."
    },
    {
      "id": "z25",
      "lesson": "a4",
      "prompt": "y″=6x tənliyində neçə ixtiyari sabit var?",
      "options": [
        "2",
        "1",
        "3",
        "0"
      ],
      "correct": 0,
      "explanation": "İki dəfə inteqrallama."
    },
    {
      "id": "z26",
      "lesson": "a5",
      "prompt": "y″−3y′+2y=0 xarakteristik tənliyi?",
      "options": [
        "r−3=0",
        "r²−3r+2=0",
        "r²+2=0",
        "r²−3=0"
      ],
      "correct": 1,
      "explanation": "y=e^(rx) əvəzindən alınır."
    }
  ],
  "materials": [
    {
      "id": "derivative.pdf",
      "title": "Mühazirə 7 — Törəmə",
      "type": "PDF",
      "url": "materials/derivative.pdf",
      "description": "Müəllimin göndərdiyi orijinal PDF."
    },
    {
      "id": "lectures.pdf",
      "title": "Ali riyaziyyat — Mühazirələr 16–30",
      "type": "PDF",
      "url": "materials/lectures.pdf",
      "description": "Müəllimin göndərdiyi orijinal PDF."
    },
    {
      "id": "ode.pdf",
      "title": "Diferensial tənliklər — 63 səhifə",
      "type": "PDF",
      "url": "materials/ode.pdf",
      "description": "Müəllimin göndərdiyi orijinal PDF."
    },
    {
      "id": "colloquium.pdf",
      "title": "Kollokvium — 35 sual",
      "type": "PDF",
      "url": "materials/colloquium.pdf",
      "description": "Müəllimin göndərdiyi material; Word sənədləri oxumaq üçün PDF-ə çevrilib."
    },
    {
      "id": "theory.pdf",
      "title": "Kollokvium — 20 nəzəri sual",
      "type": "PDF",
      "url": "materials/theory.pdf",
      "description": "Müəllimin göndərdiyi material; Word sənədləri oxumaq üçün PDF-ə çevrilib."
    },
    {
      "id": "practice.pdf",
      "title": "Əlavə məsələlər (rus dilində)",
      "type": "PDF",
      "url": "materials/practice.pdf",
      "description": "Müəllimin göndərdiyi material; Word sənədləri oxumaq üçün PDF-ə çevrilib."
    },
    {
      "id": "photo-01.jpg",
      "title": "01 · Əlyazma tapşırıq",
      "type": "Şəkil",
      "url": "materials/photo-01.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-02.jpg",
      "title": "02 · Əlyazma tapşırıq",
      "type": "Şəkil",
      "url": "materials/photo-02.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-03.jpg",
      "title": "03 · Əlyazma tapşırıq",
      "type": "Şəkil",
      "url": "materials/photo-03.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-04.jpg",
      "title": "04 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-04.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-05.jpg",
      "title": "05 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-05.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-06.jpg",
      "title": "06 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-06.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-07.jpg",
      "title": "07 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-07.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-08.jpg",
      "title": "08 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-08.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-09.jpg",
      "title": "09 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-09.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-10.jpg",
      "title": "10 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-10.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-11.jpg",
      "title": "11 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-11.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-12.jpg",
      "title": "12 · Lövhə — xətti diferensial tənlik",
      "type": "Şəkil",
      "url": "materials/photo-12.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-13.jpg",
      "title": "13 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-13.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-14.jpg",
      "title": "14 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-14.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-15.jpg",
      "title": "15 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-15.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-16.jpg",
      "title": "16 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-16.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-17.jpg",
      "title": "17 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-17.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-18.jpg",
      "title": "18 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-18.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-19.jpg",
      "title": "19 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-19.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-20.jpg",
      "title": "20 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-20.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-21.jpg",
      "title": "21 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-21.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-22.jpg",
      "title": "22 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-22.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-23.jpg",
      "title": "23 · Əlyazma həllər",
      "type": "Şəkil",
      "url": "materials/photo-23.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-24.jpg",
      "title": "24 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-24.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-25.jpg",
      "title": "25 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-25.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-26.jpg",
      "title": "26 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-26.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-27.jpg",
      "title": "27 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-27.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-28.jpg",
      "title": "28 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-28.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-29.jpg",
      "title": "29 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-29.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-30.jpg",
      "title": "30 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-30.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    },
    {
      "id": "photo-31.jpg",
      "title": "31 · Düsturlar və əlavə tapşırıqlar",
      "type": "Şəkil",
      "url": "materials/photo-31.jpg",
      "description": "Müəllimin göndərdiyi şəkil."
    }
  ],
  "theory": [
    {
      "title": "Kollokvium — 15 nəzəri sual",
      "items": [
        {
          "title": "Qeyri-müəyyən inteqral və onun xassələri",
          "lesson": "i1"
        },
        {
          "title": "Əsas inteqrallama üsulları",
          "lesson": "i3"
        },
        {
          "title": "Bəzi elementar funksiyaların qeyri-müəyyən inteqralları cədvəli",
          "lesson": "i2"
        },
        {
          "title": "Diferensial tənliklər haqqında əsas anlayışlar və onların tərifləri",
          "lesson": "o1"
        },
        {
          "title": "Dəyişənlərin ayrılmış birtərtibli adi diferensial tənliyinin həlli",
          "lesson": "o3"
        },
        {
          "title": "Dəyişənlərinə ayrıla bilən diferensial tənliyin həlli",
          "lesson": "o3"
        },
        {
          "title": "Törəməsinə görə həll edilmiş diferensial tənliyin həlli",
          "lesson": "o2"
        },
        {
          "title": "Bircins diferensial tənliyin həlli",
          "lesson": "o6"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Laqranj üsulu ilə həlli",
          "lesson": "o7"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Bernulli üsulu ilə həlli",
          "lesson": "o8"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Eyler üsulu ilə həlli",
          "lesson": "o9"
        },
        {
          "title": "Bernulli tənliyi",
          "lesson": "o10"
        },
        {
          "title": "Tam diferensial tənliyin həlli",
          "lesson": "o11"
        },
        {
          "title": "Yüksəktərtibli diferensial tənliklərə dair əsas anlayışlar",
          "lesson": "a4"
        },
        {
          "title": "Yüksəktərtibli diferensial tənliyin tərtibin azaldılması üsulu ilə həlli",
          "lesson": "a4"
        }
      ]
    },
    {
      "title": "Kollokvium — 20 nəzəri sual",
      "items": [
        {
          "title": "Qeyri-müəyyən inteqral və onun xassələri",
          "lesson": "i1"
        },
        {
          "title": "Əsas inteqrallama üsulları",
          "lesson": "i3"
        },
        {
          "title": "Bəzi elementar funksiyaların qeyri-müəyyən inteqralları cədvəli",
          "lesson": "i2"
        },
        {
          "title": "Diferensial tənliklər haqqında əsas anlayışlar və onların tərifləri",
          "lesson": "o1"
        },
        {
          "title": "Birtərtibli diferensial tənliyin həndəsi mənası",
          "lesson": "a1"
        },
        {
          "title": "Koşi məsələsi. Həllin varlığı və yeganəliyi haqqında teorem",
          "lesson": "a1"
        },
        {
          "title": "Diferensial tənliyə gətirilən məsələlər",
          "lesson": "a2"
        },
        {
          "title": "Dəyişənlərinə ayrılmış birtərtibli adi diferensial tənliklər",
          "lesson": "o3"
        },
        {
          "title": "Dəyişənlərinə ayrıla bilən diferensial tənliklər",
          "lesson": "o3"
        },
        {
          "title": "Törəməsinə görə həll edilmiş diferensial tənliklər",
          "lesson": "o2"
        },
        {
          "title": "Bircins diferensial tənliklər",
          "lesson": "o6"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Laqranj üsulu ilə həlli",
          "lesson": "o7"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Bernulli üsulu ilə həlli",
          "lesson": "o8"
        },
        {
          "title": "Birtərtibli xətti diferensial tənliyin Eyler üsulu ilə həlli",
          "lesson": "o9"
        },
        {
          "title": "Bernulli tənliyi",
          "lesson": "o10"
        },
        {
          "title": "Laqranj və Klero tənlikləri",
          "lesson": "a3"
        },
        {
          "title": "Tam diferensial tənliklər. İnteqrallayıcı vuruq",
          "lesson": "o12"
        },
        {
          "title": "Yüksəktərtibli diferensial tənliklərə dair əsas anlayışlar",
          "lesson": "a4"
        },
        {
          "title": "Tərtibi azaldıla bilən ikitərtibli diferensial tənliklər",
          "lesson": "a4"
        },
        {
          "title": "İkitərtibli sabit əmsallı xətti bircins diferensial tənliklər",
          "lesson": "a5"
        }
      ]
    }
  ]
};
