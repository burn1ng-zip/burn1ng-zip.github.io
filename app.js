/* Portfolio — static build of the Claude Design page. */
(function () {
var TEMPLATE = [{"tag":"div","a":{"onMouseOver":[{"e":"onOver"}],"onPointerDown":[{"e":"onDown"}],"style":["background: ",{"e":"bg"},"; color: ",{"e":"fg"},"; font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; min-height: 100vh; transition: background .5s, color .5s; overflow-x: hidden"]},"c":[{"tag":"header","a":{"style":["position: relative; z-index: 20; background: ",{"e":"bg"},"; border-bottom: 1px solid ",{"e":"line"},"; transition: background .5s"]},"c":[{"tag":"nav","a":{"aria-label":["주요 메뉴"],"class":["hdr"],"style":["max-width: 1440px; margin: 0 auto; padding: 18px clamp(20px, 5vw, 72px); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px"]},"c":[{"tag":"a","a":{"href":["#top"],"data-sfx":["tick"],"style":["justify-self: start; font-family: 'Archivo', sans-serif; font-weight: 900; font-size: 22px; letter-spacing: -0.03em; text-decoration: none"]},"c":[{"tag":"span","a":{"style":["font-family: 'Pretendard Variable', Pretendard, sans-serif; font-weight: 800"]},"c":[{"t":["조희정"]}]},{"tag":"span","a":{"style":["color: ",{"e":"accent"}]},"c":[{"t":["."]}]}]},{"tag":"div","a":{"class":["hdr-menu"],"style":["display: flex; align-items: center; gap: clamp(12px, 2.4vw, 32px); font-size: 14px; font-weight: 500"]},"c":[{"tag":"a","a":{"href":["#work"],"data-sfx":["tick"],"style":["text-decoration: none"]},"c":[{"t":["Work"]}]},{"tag":"a","a":{"href":["#about"],"data-sfx":["tick"],"style":["text-decoration: none"]},"c":[{"t":["About"]}]},{"tag":"a","a":{"href":["#resume"],"data-sfx":["tick"],"style":["text-decoration: none"]},"c":[{"t":["Resume"]}]},{"tag":"a","a":{"href":["#contact"],"data-sfx":["pop"],"class":["btn"],"style":["text-decoration: none; background: ",{"e":"accent"},"; color: #FFFFFF; padding: 12px 20px; border-radius: 999px; font-weight: 700"]},"c":[{"t":["Let’s talk"]}]}]},{"tag":"div","a":{"class":["hdr-tools"],"style":["justify-self: end; display: flex; align-items: center; gap: 10px"]},"c":[{"tag":"button","a":{"type":["button"],"role":["switch"],"aria-checked":[{"e":"darkChecked"}],"aria-label":["다크 모드"],"onClick":[{"e":"toggleMode"}],"data-sfx":["tick"],"style":["display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 4px; border: none; background: transparent; color: ",{"e":"fg"},"; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.08em; cursor: pointer"]},"c":[{"tag":"span","a":{"aria-hidden":["true"],"style":["position: relative; display: block; width: 52px; height: 28px; border-radius: 999px; background: ",{"e":"trackBg"},"; transition: background .3s"]},"c":[{"tag":"span","a":{"style":["position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 999px; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,.25); display: flex; align-items: center; justify-content: center; color: #111111; transform: ",{"e":"knobX"},"; transition: transform .35s cubic-bezier(.3,1.4,.5,1)"]},"c":[{"if":[{"e":"darkOn"}],"c":[{"tag":"svg","a":{"width":["12"],"height":["12"],"viewBox":["0 0 24 24"],"fill":["currentColor"]},"c":[{"tag":"path","a":{"d":["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"]},"c":[]}]}]},{"if":[{"e":"darkOff"}],"c":[{"tag":"svg","a":{"width":["12"],"height":["12"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2.4"],"stroke-linecap":["round"]},"c":[{"tag":"circle","a":{"cx":["12"],"cy":["12"],"r":["4"]},"c":[]},{"tag":"path","a":{"d":["M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"]},"c":[]}]}]}]}]}]},{"tag":"button","a":{"type":["button"],"onClick":[{"e":"toggleSound"}],"data-sfx":["tick"],"aria-label":[{"e":"soundAria"}],"class":["btn"],"style":["display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; flex: none; border-radius: 999px; border: none; background: ",{"e":"card"},"; color: ",{"e":"fg"},"; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.08em; cursor: pointer"]},"c":[{"tag":"svg","a":{"width":["16"],"height":["16"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2"],"stroke-linecap":["round"],"stroke-linejoin":["round"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M11 5L6 9H3v6h3l5 4z"]},"c":[]},{"if":[{"e":"soundOn"}],"c":[{"tag":"path","a":{"d":["M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"]},"c":[]}]},{"if":[{"e":"soundOff"}],"c":[{"tag":"path","a":{"d":["M16 9l5 6M21 9l-5 6"]},"c":[]}]}]}]}]}]}]},{"tag":"main","a":{"id":["main"]},"c":[{"if":[{"e":"floatOn"}],"c":[{"tag":"nav","a":{"aria-label":["빠른 메뉴"],"class":["float-nav"],"style":["position: fixed; top: 16px; left: 0; right: 0; margin: 0 auto; width: max-content; max-width: calc(100% - 24px); z-index: 30; display: flex; align-items: center; gap: 2px; padding: 6px; border-radius: 999px; background: ",{"e":"floatBg"},"; border: 1px solid ",{"e":"line"},"; box-shadow: 0 10px 30px rgba(0,0,0,.14); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); font-size: 14px; font-weight: 500"]},"c":[{"tag":"a","a":{"href":["#work"],"data-sfx":["tick"],"style":["text-decoration: none; min-height: 44px; padding: 0 clamp(12px, 2vw, 20px); display: flex; align-items: center; border-radius: 999px"]},"c":[{"t":["Work"]}]},{"tag":"a","a":{"href":["#about"],"data-sfx":["tick"],"style":["text-decoration: none; min-height: 44px; padding: 0 clamp(12px, 2vw, 20px); display: flex; align-items: center; border-radius: 999px"]},"c":[{"t":["About"]}]},{"tag":"a","a":{"href":["#resume"],"data-sfx":["tick"],"style":["text-decoration: none; min-height: 44px; padding: 0 clamp(12px, 2vw, 20px); display: flex; align-items: center; border-radius: 999px"]},"c":[{"t":["Resume"]}]},{"tag":"a","a":{"href":["#contact"],"data-sfx":["pop"],"class":["btn"],"style":["text-decoration: none; min-height: 44px; padding: 0 20px; display: flex; align-items: center; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-weight: 700"]},"c":[{"t":["Let’s talk"]}]}]}]},{"if":[{"e":"heroClub"}],"c":[{"tag":"section","a":{"id":["top"],"class":["club"],"style":["position: relative; background-color: ",{"e":"accent"},"; color: #FFFFFF; overflow: hidden"]},"c":[{"tag":"div","a":{"style":["position: relative; max-width: 1440px; margin: 0 auto; padding: clamp(48px, 7vw, 96px) clamp(20px, 5vw, 72px) clamp(150px, 16vw, 220px); min-height: clamp(560px, 62vw, 860px)"]},"c":[{"tag":"h1","a":{"style":["position: relative; z-index: 1; margin: 0; text-align: center; font-family: 'Archivo', sans-serif; font-weight: 900; font-stretch: 118%; text-transform: uppercase; font-size: clamp(52px, 11vw, 176px); line-height: .86; letter-spacing: -0.03em"]},"c":[{"tag":"span","a":{"class":["club-line"],"style":["display: block; position: relative; animation-delay: .05s"]},"c":[{"tag":"span","a":{"class":["club-hash"],"aria-hidden":["true"]},"c":[{"t":["#"]}]},{"t":["Graphic"]}]},{"tag":"span","a":{"class":["club-line"],"style":["display: block; animation-delay: .15s"]},"c":[{"t":["Branding"]}]},{"tag":"span","a":{"class":["club-line"],"style":["display: block; animation-delay: .25s"]},"c":[{"t":["Designer"]}]}]},{"tag":"svg","a":{"class":["sq sq1"],"viewBox":["0 0 220 160"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M14 120 C40 40, 90 40, 80 100 C72 150, 130 150, 150 90 C162 52, 180 40, 206 44 M178 22 L208 44 L184 70"],"fill":["none"],"stroke":["#D4FF3A"],"stroke-width":["12"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[]}]},{"tag":"svg","a":{"class":["sq sq2"],"viewBox":["0 0 200 200"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M30 20 C120 10, 190 60, 160 110 C140 146, 80 120, 100 90 C120 60, 170 110, 150 176 M120 158 L150 180 L172 150"],"fill":["none"],"stroke":["#D4FF3A"],"stroke-width":["12"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[]}]},{"tag":"div","a":{"class":["glass g1"],"style":["position: absolute; z-index: 2; left: clamp(4%, 16vw, 22%); bottom: clamp(70px, 9vw, 130px)"]},"c":[{"tag":"img","a":{"src":["images1/44c0dc4543d3.jpg"],"alt":["조희정 프로필 사진"],"style":["display: block; width: 80px; height: 80px; border-radius: 999px; object-fit: cover; object-position: center; border: 2px solid rgba(255,255,255,.7)"]},"c":[]},{"tag":"span","a":{"style":["font-family: 'Pretendard Variable', Pretendard, sans-serif; font-size: 20px; font-weight: 800; letter-spacing: -0.03em"]},"c":[{"t":["조희정"]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: .85"]},"c":[{"t":["Multi Designer · Seoul"]}]}]},{"tag":"a","a":{"href":["#work"],"class":["glass g2"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.all"}],"aria-label":["전체 작업 보기"],"style":["position: absolute; z-index: 2; right: clamp(4%, 20vw, 26%); top: clamp(120px, 14vw, 200px); text-decoration: none; color: #FFFFFF"]},"c":[{"tag":"span","a":{"style":["width: 64px; height: 64px; border-radius: 999px; background: #111111; color: #D4FF3A; display: flex; align-items: center; justify-content: center; font-family: 'Pixam', 'Archivo', sans-serif; font-size: 26px"]},"c":[{"t":["✶"]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 18px; font-weight: 800"]},"c":[{"t":["Selected Work"]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: .85"]},"c":[{"t":[{"e":"projectCount"}," projects · 기여도 100%"]}]}]},{"tag":"a","a":{"href":["#contact"],"class":["club-badge"],"data-sfx":["pop"],"aria-label":["Let’s work together — 연락하기"],"style":["position: absolute; z-index: 3; right: clamp(16px, 6vw, 96px); bottom: clamp(40px, 6vw, 90px); width: clamp(110px, 12vw, 168px); height: clamp(110px, 12vw, 168px)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 200 200"],"aria-hidden":["true"],"style":["display: block; width: 100%; height: 100%"]},"c":[{"tag":"defs","a":{},"c":[{"tag":"path","a":{"id":["clubBadge"],"d":["M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"]},"c":[]}]},{"tag":"circle","a":{"cx":["100"],"cy":["100"],"r":["98"],"fill":["#D4FF3A"]},"c":[]},{"tag":"g","a":{"class":["spin"],"style":["transform-origin: 100px 100px"]},"c":[{"tag":"text","a":{"font-family":["Archivo, sans-serif"],"font-weight":["800"],"font-size":["19"],"letter-spacing":["2.6"],"fill":["#111111"]},"c":[{"tag":"textPath","a":{"href":["#clubBadge"]},"c":[{"t":["LET’S WORK TOGETHER • LET’S WORK •"]}]}]}]},{"tag":"path","a":{"d":["M70 120 C80 80, 100 80, 100 104 C100 128, 122 128, 130 92 M118 84 L132 90 L138 76"],"fill":["none"],"stroke":["#111111"],"stroke-width":["7"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[]}]}]}]},{"tag":"div","a":{"style":["position: relative; z-index: 2; background: ",{"e":"bg"},"; border-radius: 40px 40px 0 0; margin-top: -72px"]},"c":[{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(28px, 3vw, 44px) clamp(20px, 5vw, 72px) clamp(40px, 5vw, 64px); display: flex; flex-wrap: wrap; gap: 16px"]},"c":[{"tag":"a","a":{"href":["#work"],"class":["ccard"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.branding"}],"style":["flex: 1 1 260px; min-width: 0; text-decoration: none; color: ",{"e":"fg"},"; background: ",{"e":"card"},"; border-radius: 28px; padding: clamp(22px, 2.6vw, 34px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; animation-delay: 0.5s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 900; font-stretch: 118%; text-transform: uppercase; font-size: clamp(20px, 2vw, 28px); line-height: 1.02; letter-spacing: -0.01em"]},"c":[{"t":["Brand"]},{"tag":"br","a":{},"c":[]},{"t":["Identity"]}]},{"tag":"span","a":{"style":["font-size: 13px; color: ",{"e":"muted"}]},"c":[{"t":["BI · 디자인 시스템 · 리브랜딩"]}]},{"tag":"span","a":{"class":["cpill"],"style":["margin-top: 10px; display: inline-flex; align-items: center; gap: 10px; background: ",{"e":"accent"},"; color: #FFFFFF; padding: 12px 18px; border-radius: 999px; font-size: 14px; font-weight: 700"]},"c":[{"t":["ZETPL · 배틀리카"]},{"tag":"span","a":{"style":["background: #D4FF3A; color: #111111; border-radius: 999px; padding: 3px 9px; font-family: 'Archivo', sans-serif; font-size: 11px; font-weight: 800"]},"c":[{"t":["VIEW"]}]}]}]},{"tag":"span","a":{"class":["carrow"],"aria-hidden":["true"],"style":["flex: none; align-self: center; color: ",{"e":"fg"}]},"c":[{"tag":"svg","a":{"width":["44"],"height":["30"],"viewBox":["0 0 44 30"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M4 22 C10 6, 18 6, 18 16 C18 26, 28 26, 32 12 M26 8 L33 11 L36 4"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["3.2"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[]}]}]},{"tag":"a","a":{"href":["#work"],"class":["ccard"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.esports"}],"style":["flex: 1 1 260px; min-width: 0; text-decoration: none; color: ",{"e":"fg"},"; background: ",{"e":"card"},"; border-radius: 28px; padding: clamp(22px, 2.6vw, 34px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; animation-delay: 0.6s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 900; font-stretch: 118%; text-transform: uppercase; font-size: clamp(20px, 2vw, 28px); line-height: 1.02; letter-spacing: -0.01em"]},"c":[{"t":["e-Sports"]},{"tag":"br","a":{},"c":[]},{"t":["Key Visual"]}]},{"tag":"span","a":{"style":["font-size: 13px; color: ",{"e":"muted"}]},"c":[{"t":["대회 KV · Logo · 방송 OAP"]}]},{"tag":"span","a":{"class":["cpill"],"style":["margin-top: 10px; display: inline-flex; align-items: center; gap: 10px; background: ",{"e":"accent"},"; color: #FFFFFF; padding: 12px 18px; border-radius: 999px; font-size: 14px; font-weight: 700"]},"c":[{"t":["이리 서바이벌 · 클랜 교류전"]},{"tag":"span","a":{"style":["background: #D4FF3A; color: #111111; border-radius: 999px; padding: 3px 9px; font-family: 'Archivo', sans-serif; font-size: 11px; font-weight: 800"]},"c":[{"t":["VIEW"]}]}]}]},{"tag":"span","a":{"class":["carrow"],"aria-hidden":["true"],"style":["flex: none; align-self: center; color: ",{"e":"fg"}]},"c":[{"tag":"svg","a":{"width":["44"],"height":["30"],"viewBox":["0 0 44 30"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M4 22 C10 6, 18 6, 18 16 C18 26, 28 26, 32 12 M26 8 L33 11 L36 4"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["3.2"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[]}]}]},{"tag":"a","a":{"href":["#work"],"class":["ccard"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.uiux"}],"style":["flex: 1 1 260px; min-width: 0; text-decoration: none; color: ",{"e":"fg"},"; background: ",{"e":"card"},"; border-radius: 28px; padding: clamp(22px, 2.6vw, 34px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; animation-delay: 0.7s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 900; font-stretch: 118%; text-transform: uppercase; font-size: clamp(20px, 2vw, 28px); line-height: 1.02; letter-spacing: -0.01em"]},"c":[{"t":["UI/UX"]},{"tag":"br","a":{},"c":[]},{"t":["System"]}]},{"tag":"span","a":{"style":["font-size: 13px; color: ",{"e":"muted"}]},"c":[{"t":["백오피스 · 런처 · 웹 기획"]}]},{"tag":"span","a":{"class":["cpill"],"style":["margin-top: 10px; display: inline-flex; align-items: center; gap: 10px; background: ",{"e":"accent"},"; color: #FFFFFF; padding: 12px 18px; border-radius: 999px; font-size: 14px; font-weight: 700"]},"c":[{"t":["ZETPL 런처 · Kiosk"]},{"tag":"span","a":{"style":["background: #D4FF3A; color: #111111; border-radius: 999px; padding: 3px 9px; font-family: 'Archivo', sans-serif; font-size: 11px; font-weight: 800"]},"c":[{"t":["VIEW"]}]}]}]}]}]}]}]},{"if":[{"e":"heroEditorial"}],"c":[{"tag":"section","a":{"id":["top"],"style":["max-width: 1440px; margin: 0 auto; padding: clamp(36px, 5vw, 72px) clamp(20px, 5vw, 72px) clamp(48px, 6vw, 80px)"]},"c":[{"tag":"p","a":{"class":["fade-up"],"data-scramble":["1"],"style":["margin: 0 0 clamp(20px, 3vw, 36px); font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.16em; color: ",{"e":"muted"}]},"c":[{"t":["PORTFOLIO"]}]},{"tag":"h1","a":{"style":["margin: 0; font-weight: 400; font-size: clamp(40px, 7.4vw, 118px); line-height: 1; letter-spacing: -0.035em"]},"c":[{"tag":"span","a":{"class":["hrow"],"style":["display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .1em .22em; padding: .14em 0 .1em; border-bottom: 1px solid ",{"e":"line"},"; animation-delay: .05s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif; letter-spacing: -0.01em"]},"c":[{"t":["Graphic"]}]},{"tag":"a","a":{"href":["#work"],"class":["hshape"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.branding"}],"aria-label":["Branding 작업 보기"],"style":["position: relative; display: block; flex: none; width: 2.4em; height: .8em; animation-delay: 0.35s"]},"c":[{"tag":"span","a":{"class":["htag"],"style":["color: ",{"e":"tagColor"}]},"c":[{"t":["#branding"]}]},{"tag":"svg","a":{"viewBox":["0 0 230 80"],"preserveAspectRatio":["none"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M40 0 H95 A20 20 0 0 0 135 0 H190 A40 40 0 0 1 190 80 H135 A20 20 0 0 0 95 80 H40 A40 40 0 0 1 40 0 Z"],"fill":[{"e":"accent"}]},"c":[]},{"tag":"text","a":{"x":["50%"],"y":["54%"],"text-anchor":["middle"],"dominant-baseline":["middle"],"font-family":["Pixam, Archivo, sans-serif"],"font-size":["30"],"fill":["#FFFFFF"]},"c":[{"t":["Aa"]}]}]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 500; color: ",{"e":"accent"}]},"c":[{"t":["Bran"]},{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif"]},"c":[{"t":["d"]}]}]}]},{"tag":"span","a":{"class":["hrow"],"style":["display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .1em .22em; padding: .14em 0 .1em; border-bottom: 1px solid ",{"e":"line"},"; animation-delay: .15s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 500; color: ",{"e":"accent"}]},"c":[{"t":["& UI/U"]},{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif"]},"c":[{"t":["X"]}]}]},{"tag":"a","a":{"href":["#work"],"class":["hshape"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.uiux"}],"aria-label":["UI/UX 작업 보기"],"style":["position: relative; display: block; flex: none; width: 2.1em; height: .8em; animation-delay: 0.45s"]},"c":[{"tag":"span","a":{"class":["htag"],"style":["color: ",{"e":"tagColor"}]},"c":[{"t":["#ui/ux"]}]},{"tag":"svg","a":{"viewBox":["0 0 200 80"],"preserveAspectRatio":["none"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M10 0 H190 A40 40 0 0 0 190 80 H10 A40 40 0 0 0 10 0 Z"],"fill":[{"e":"fg"}]},"c":[]},{"tag":"text","a":{"x":["50%"],"y":["54%"],"text-anchor":["middle"],"dominant-baseline":["middle"],"font-family":["Pixam, Archivo, sans-serif"],"font-size":["30"],"fill":[{"e":"bg"}]},"c":[{"t":["UI"]}]}]}]},{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif; letter-spacing: -0.01em"]},"c":[{"t":["Designer"]}]}]},{"tag":"span","a":{"class":["hrow"],"style":["display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .1em .22em; padding: .14em 0 .1em; border-bottom: 1px solid ",{"e":"line"},"; animation-delay: .25s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif; letter-spacing: -0.01em"]},"c":[{"t":["for"]}]},{"tag":"a","a":{"href":["#work"],"class":["hshape"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.esports"}],"aria-label":["e-Sports 작업 보기"],"style":["position: relative; display: block; flex: none; width: 2.9em; height: .8em; animation-delay: 0.55s"]},"c":[{"tag":"span","a":{"class":["htag"],"style":["color: ",{"e":"tagColor"}]},"c":[{"t":["#e-sports"]}]},{"tag":"svg","a":{"viewBox":["0 0 260 80"],"preserveAspectRatio":["none"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M16 0 H244 Q252 0 248 7 L226 40 L248 73 Q252 80 244 80 H16 Q8 80 12 73 L34 40 L12 7 Q8 0 16 0 Z"],"fill":["#C7CEFF"]},"c":[]},{"tag":"text","a":{"x":["50%"],"y":["54%"],"text-anchor":["middle"],"dominant-baseline":["middle"],"font-family":["Pixam, Archivo, sans-serif"],"font-size":["30"],"fill":["#111111"]},"c":[{"t":["VS"]}]}]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 500; color: ",{"e":"accent"}]},"c":[{"t":["Storie"]},{"tag":"span","a":{"style":["font-family: 'Pixam','Archivo',sans-serif"]},"c":[{"t":["s"]}]}]}]}]},{"tag":"div","a":{"class":["hrow"],"style":["font-size: clamp(40px, 7.4vw, 118px); line-height: 1; letter-spacing: -0.035em; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .2em .4em; padding: .2em 0 .16em; border-bottom: 1px solid ",{"e":"line"},"; animation-delay: .35s"]},"c":[{"tag":"span","a":{"style":["font-family: 'Pretendard Variable', Pretendard, sans-serif; font-weight: 800; letter-spacing: -0.05em"]},"c":[{"t":["조희정"]},{"tag":"span","a":{"style":["color: ",{"e":"accent"}]},"c":[{"t":["."]}]}]},{"tag":"span","a":{"class":["intro2"],"style":["flex: 1 1 300px; min-width: 0; max-width: 640px; font-family: 'Pretendard Variable', Pretendard, sans-serif; line-height: 1.7; font-weight: 500; letter-spacing: 0; color: ",{"e":"fg"}]},"c":[{"tag":"span","a":{"style":["display: block"]},"c":[{"tag":"span","a":{"class":["ln"]},"c":[{"t":["e스포츠 대회 키비주얼부터 브랜드 시스템, 게임, 엔터테인먼트 공간의 화면까지."]}]},{"tag":"span","a":{"class":["ln"]},"c":[{"t":["타깃의 취향을 읽고 브랜드의 서사를 쌓는 디자이너 조희정입니다."]}]}]}]},{"tag":"a","a":{"href":["#work"],"class":["hshape"],"data-sfx":["pop"],"onClick":[{"e":"heroPick.all"}],"aria-label":["전체 작업 보기"],"style":["position: relative; display: block; flex: none; width: 3.6em; height: .8em; animation-delay: 0.65s"]},"c":[{"tag":"span","a":{"class":["htag"],"style":["color: ",{"e":"tagColor"}]},"c":[{"t":["#all_works"]}]},{"tag":"svg","a":{"viewBox":["0 0 340 80"],"preserveAspectRatio":["none"],"aria-hidden":["true"]},"c":[{"tag":"g","a":{"fill":[{"e":"accent"}]},"c":[{"tag":"circle","a":{"cx":["40"],"cy":["40"],"r":["40"]},"c":[]},{"tag":"circle","a":{"cx":["105"],"cy":["40"],"r":["40"]},"c":[]},{"tag":"circle","a":{"cx":["170"],"cy":["40"],"r":["40"]},"c":[]},{"tag":"circle","a":{"cx":["235"],"cy":["40"],"r":["40"]},"c":[]},{"tag":"circle","a":{"cx":["300"],"cy":["40"],"r":["40"]},"c":[]},{"tag":"rect","a":{"x":["40"],"y":["6"],"width":["260"],"height":["68"]},"c":[]}]},{"tag":"text","a":{"x":["50%"],"y":["54%"],"text-anchor":["middle"],"dominant-baseline":["middle"],"font-family":["Pixam, Archivo, sans-serif"],"font-size":["24"],"fill":["#FFFFFF"]},"c":[{"t":["VIEW ALL →"]}]}]}]}]}]}]},{"if":[{"e":"heroClassic"}],"c":[{"tag":"section","a":{"id":["top"],"style":["max-width: 1440px; margin: 0 auto; padding: clamp(40px, 7vw, 96px) clamp(20px, 5vw, 72px) clamp(48px, 6vw, 80px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 520px), 1fr)); gap: clamp(32px, 5vw, 64px); align-items: end"]},"c":[{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 32px"]},"c":[{"tag":"p","a":{"class":["fade-up"],"data-scramble":["1"],"style":["margin: 0; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.16em; color: ",{"e":"muted"}]},"c":[{"t":["PORTFOLIO"]}]},{"tag":"h1","a":{"style":["margin: 0; line-height: 0.88"]},"c":[{"tag":"span","a":{"class":["serif fade-up"],"data-scramble":["1"],"style":["display: block; font-size: clamp(36px, 5.4vw, 84px); margin-bottom: 8px; animation-delay: .1s"]},"c":[{"t":["Graphic & Brand"]}]},{"tag":"span","a":{"class":["disp"],"style":["display: block; overflow: hidden; font-size: clamp(64px, 11vw, 176px); color: ",{"e":"accent"},"; padding-bottom: 6px"]},"c":[{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .25s"]},"c":[{"t":["D"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .3s"]},"c":[{"t":["E"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .35s"]},"c":[{"t":["S"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .4s"]},"c":[{"t":["I"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .45s"]},"c":[{"t":["G"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .5s"]},"c":[{"t":["N"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .55s"]},"c":[{"t":["E"]}]},{"tag":"span","a":{"class":["ltr"],"style":["animation-delay: .6s"]},"c":[{"t":["R"]}]}]}]},{"tag":"div","a":{"class":["introrow"],"style":["display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-end; justify-content: space-between"]},"c":[{"tag":"div","a":{"class":["fade-up intro2c"],"style":["display: flex; flex-direction: column; gap: 10px; flex: 1 1 auto; min-width: min(100%, 560px); animation-delay: .7s"]},"c":[{"tag":"span","a":{"style":["display: block; width: 40px; height: 2px; background: ",{"e":"fg"}]},"c":[]},{"tag":"p","a":{"style":["margin: 0; line-height: 1.7; font-weight: 500"]},"c":[{"tag":"span","a":{"class":["ln"]},"c":[{"t":["e스포츠 대회 키비주얼부터 브랜드 시스템, 게임, 엔터테인먼트 공간의 화면까지."]}]},{"tag":"span","a":{"class":["ln"]},"c":[{"t":["타깃의 취향을 읽고 브랜드의 서사를 쌓는 디자이너 조희정입니다."]}]}]}]},{"tag":"svg","a":{"class":["nudge"],"width":["96"],"height":["96"],"viewBox":["0 0 100 100"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["12"],"stroke-linecap":["square"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M14 14 L82 82 M82 30 L82 82 L30 82"]},"c":[]}]}]},{"tag":"ul","a":{"class":["fade-up chips"],"data-sfx-list":["blip"],"aria-label":["전문 분야"],"style":["list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; animation-delay: .85s"]},"c":[{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#Branding"]}]},{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#Key_Visual"]}]},{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#UI/UX"]}]},{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#Design_System"]}]},{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#e-Sports"]}]},{"tag":"li","a":{"style":["padding: 8px 16px; border: 1px solid ",{"e":"fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":["#UX_기획"]}]}]}]},{"tag":"div","a":{"class":["fade-up classic-poster"],"style":["position: relative; aspect-ratio: 1 / 1; max-height: 640px; background: ",{"e":"accent"},"; border-radius: 28px; overflow: hidden; color: #FFFFFF; animation-delay: .2s"]},"c":[{"tag":"div","a":{"class":["disp"],"aria-hidden":["true"],"style":["position: absolute; inset: 8% 6% 22% 8%; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: center; justify-items: center; font-size: clamp(64px, 9vw, 150px); line-height: 0.8"]},"c":[{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .5s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(-90deg)"]},"c":[{"t":["P"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .58s"]},"c":[{"t":["O"]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .66s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(18deg)"]},"c":[{"t":["R"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .74s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(-24deg)"]},"c":[{"t":["T"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .82s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(90deg)"]},"c":[{"t":["F"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .9s"]},"c":[{"t":["O"]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: .98s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(180deg)"]},"c":[{"t":["L"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: 1.06s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(-12deg)"]},"c":[{"t":["I"]}]}]},{"tag":"span","a":{"class":["tumble"],"style":["animation-delay: 1.14s"]},"c":[{"tag":"span","a":{"style":["display: inline-block; transform: rotate(32deg)"]},"c":[{"t":["O"]}]}]}]},{"tag":"div","a":{"style":["position: absolute; left: 8%; right: 8%; bottom: 7%; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["font-size: clamp(40px, 5vw, 72px); line-height: 0.85"]},"c":[]},{"tag":"span","a":{"style":["display: block; flex: 1; height: clamp(22px, 2.6vw, 36px); background: #FFFFFF; margin-bottom: 4px"]},"c":[]}]},{"tag":"svg","a":{"class":["spin"],"viewBox":["0 0 200 200"],"role":["img"],"aria-label":["Open for projects"],"style":["position: absolute; top: 5%; right: 5%; width: clamp(96px, 11vw, 150px); height: clamp(96px, 11vw, 150px)"]},"c":[{"tag":"defs","a":{},"c":[{"tag":"path","a":{"id":["badgeCircle"],"d":["M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"]},"c":[]}]},{"tag":"circle","a":{"cx":["100"],"cy":["100"],"r":["98"],"fill":["#FFFFFF"]},"c":[]},{"tag":"text","a":{"font-family":["Archivo, sans-serif"],"font-weight":["700"],"font-size":["17"],"letter-spacing":["3.2"],"fill":["#111111"]},"c":[{"tag":"textPath","a":{"href":["#badgeCircle"]},"c":[{"t":["OPEN FOR PROJECTS • OPEN FOR PROJECTS •"]}]}]},{"tag":"text","a":{"x":["100"],"y":["114"],"text-anchor":["middle"],"font-family":["Archivo, sans-serif"],"font-weight":["900"],"font-size":["52"],"fill":[{"e":"accent"}]},"c":[{"t":["✶"]}]}]}]}]}]},{"tag":"div","a":{"aria-hidden":["true"],"style":["background: ",{"e":"fg"},"; color: ",{"e":"bg"},"; overflow: hidden; padding: 18px 0; transform: rotate(-1.5deg) scale(1.03); transition: background .5s, color .5s"]},"c":[{"tag":"div","a":{"class":["marquee disp"],"style":["gap: 40px; font-size: clamp(28px, 3.6vw, 52px); white-space: nowrap"]},"c":[{"tag":"span","a":{},"c":[{"t":["BRANDING ✶ KEY VISUAL ✶ UI/UX ✶ DESIGN SYSTEM ✶ E-SPORTS ✶ PROMOTION ✶"]}]},{"tag":"span","a":{},"c":[{"t":["BRANDING ✶ KEY VISUAL ✶ UI/UX ✶ DESIGN SYSTEM ✶ E-SPORTS ✶ PROMOTION ✶"]}]}]}]},{"tag":"section","a":{"aria-labelledby":["svc-title"],"style":["background: ",{"e":"accent"},"; color: #FFFFFF; margin-top: clamp(40px, 6vw, 80px)"]},"c":[{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(56px, 8vw, 112px) clamp(20px, 5vw, 72px) 0"]},"c":[{"tag":"div","a":{"class":["reveal"],"style":["display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 32px"]},"c":[{"tag":"h2","a":{"id":["svc-title"],"style":["margin: 0; line-height: 0.9"]},"c":[{"tag":"span","a":{"class":["disp"],"data-scramble":["1"],"style":["display: block; font-size: clamp(56px, 8vw, 128px)"]},"c":[{"t":["ALL YOUR"]}]},{"tag":"span","a":{"class":["serif"],"data-scramble":["1"],"style":["display: block; font-size: clamp(44px, 6.4vw, 104px); margin-top: 8px"]},"c":[{"t":["brand needs"]}]}]},{"tag":"div","a":{"style":["max-width: 320px; display: flex; flex-direction: column; gap: 20px; padding-top: 12px"]},"c":[{"tag":"p","a":{"style":["margin: 0; font-size: 17px; line-height: 1.7"]},"c":[{"t":["대회 키비주얼과 로고, 브랜드 가이드와 디자인 시스템, 앱부터 매장 DID까지 — 하나의 톤앤매너로 온라인과 현장을 잇습니다."]}]},{"tag":"a","a":{"href":["#contact"],"data-sfx":["pop"],"class":["btn"],"style":["align-self: flex-start; background: #FFFFFF; color: #111111; text-decoration: none; padding: 14px 24px; border-radius: 999px; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.06em"]},"c":[{"t":["BOOK A CALL"]}]}]}]},{"tag":"ul","a":{"data-sfx-list":["note"],"ref":[{"e":"pillsRef"}],"onMouseMove":[{"e":"onPillsMove"}],"onMouseLeave":[{"e":"onPillsLeave"}],"aria-label":["서비스 목록"],"style":["list-style: none; margin: 32px 0 0; padding: 0; position: relative; height: clamp(420px, 40vw, 560px); overflow: hidden; touch-action: pan-y"]},"c":[{"tag":"li","a":{"class":["body"],"data-r":["100"],"style":["position: absolute; left: 0; top: 0; width: 200px; height: 200px; color: #111111; transform: translate3d(80px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50.0 1.0 L65.3 13.0 L84.6 15.4 L87.0 34.7 L99.0 50.0 L87.0 65.3 L84.6 84.6 L65.3 87.0 L50.0 99.0 L34.7 87.0 L15.4 84.6 L13.0 65.3 L1.0 50.0 L13.0 34.7 L15.4 15.4 L34.7 13.0 Z"],"fill":["#FFFFFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Brand"]},{"tag":"br","a":{},"c":[]},{"t":["Identity"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["92"],"style":["position: absolute; left: 0; top: 0; width: 184px; height: 184px; color: #FFFFFF; transform: translate3d(200px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50 1 A49 49 0 1 1 49.99 1 Z"],"fill":["#111111"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Key"]},{"tag":"br","a":{},"c":[]},{"t":["Visual"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["96"],"style":["position: absolute; left: 0; top: 0; width: 192px; height: 192px; color: #111111; transform: translate3d(320px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50 2 C88 2 98 12 98 50 C98 88 88 98 50 98 C12 98 2 88 2 50 C2 12 12 2 50 2 Z"],"fill":["#FFFFFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["UI/UX"]},{"tag":"br","a":{},"c":[]},{"t":["Design"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["94"],"style":["position: absolute; left: 0; top: 0; width: 188px; height: 188px; color: #111111; transform: translate3d(440px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M99.0 50.0 L74.5 92.4 L25.5 92.4 L1.0 50.0 L25.5 7.6 L74.5 7.6 Z"],"fill":["#C7CEFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Design"]},{"tag":"br","a":{},"c":[]},{"t":["System"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["72"],"style":["position: absolute; left: 0; top: 0; width: 144px; height: 144px; color: #FFFFFF; transform: translate3d(560px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M68.8 4.7 L95.3 31.2 L95.3 68.8 L68.8 95.3 L31.2 95.3 L4.7 68.8 L4.7 31.2 L31.2 4.7 Z"],"fill":["#111111"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Logo"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["74"],"style":["position: absolute; left: 0; top: 0; width: 148px; height: 148px; color: #111111; transform: translate3d(680px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50.0 1.0 L96.6 34.9 L78.8 89.6 L21.2 89.6 L3.4 34.9 Z"],"fill":["#C7CEFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Kiosk"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["90"],"style":["position: absolute; left: 0; top: 0; width: 180px; height: 180px; color: #111111; transform: translate3d(800px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M88.0 50.0 A15.3 15.3 0 0 1 76.9 76.9 A15.3 15.3 0 0 1 50.0 88.0 A15.3 15.3 0 0 1 23.1 76.9 A15.3 15.3 0 0 1 12.0 50.0 A15.3 15.3 0 0 1 23.1 23.1 A15.3 15.3 0 0 1 50.0 12.0 A15.3 15.3 0 0 1 76.9 23.1 A15.3 15.3 0 0 1 88.0 50.0 Z"],"fill":["#FFFFFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Social"]},{"tag":"br","a":{},"c":[]},{"t":["Media"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["92"],"style":["position: absolute; left: 0; top: 0; width: 184px; height: 184px; color: #111111; transform: translate3d(920px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50.0 1.0 L60.6 10.4 L74.5 7.6 L79.0 21.0 L92.4 25.5 L89.6 39.4 L99.0 50.0 L89.6 60.6 L92.4 74.5 L79.0 79.0 L74.5 92.4 L60.6 89.6 L50.0 99.0 L39.4 89.6 L25.5 92.4 L21.0 79.0 L7.6 74.5 L10.4 60.6 L1.0 50.0 L10.4 39.4 L7.6 25.5 L21.0 21.0 L25.5 7.6 L39.4 10.4 Z"],"fill":["#C7CEFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Broadcast"]},{"tag":"br","a":{},"c":[]},{"t":["OAP"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["88"],"style":["position: absolute; left: 0; top: 0; width: 176px; height: 176px; color: #111111; transform: translate3d(1040px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M68.8 4.7 L95.3 31.2 L95.3 68.8 L68.8 95.3 L31.2 95.3 L4.7 68.8 L4.7 31.2 L31.2 4.7 Z"],"fill":["#FFFFFF"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Web"]},{"tag":"br","a":{},"c":[]},{"t":["Planning"]}]}]},{"tag":"li","a":{"class":["body"],"data-r":["96"],"style":["position: absolute; left: 0; top: 0; width: 192px; height: 192px; color: #FFFFFF; transform: translate3d(1160px, -400px, 0)"]},"c":[{"tag":"svg","a":{"viewBox":["0 0 100 100"],"aria-hidden":["true"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible"]},"c":[{"tag":"path","a":{"d":["M50.0 1.0 L58.4 7.8 L68.8 4.7 L73.9 14.2 L84.6 15.4 L85.8 26.1 L95.3 31.2 L92.2 41.6 L99.0 50.0 L92.2 58.4 L95.3 68.8 L85.8 73.9 L84.6 84.6 L73.9 85.8 L68.8 95.3 L58.4 92.2 L50.0 99.0 L41.6 92.2 L31.2 95.3 L26.1 85.8 L15.4 84.6 L14.2 73.9 L4.7 68.8 L7.8 58.4 L1.0 50.0 L7.8 41.6 L4.7 31.2 L14.2 26.1 L15.4 15.4 L26.1 14.2 L31.2 4.7 L41.6 7.8 Z"],"fill":["#111111"]},"c":[]}]},{"tag":"span","a":{"class":["body-txt"]},"c":[{"t":["Promotion"]}]}]}]}]}]},{"tag":"section","a":{"id":["work"],"aria-labelledby":["work-title"],"style":["max-width: 1440px; margin: 0 auto; padding: clamp(64px, 9vw, 128px) clamp(20px, 5vw, 72px)"]},"c":[{"tag":"div","a":{"class":["reveal"],"style":["display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 40px"]},"c":[{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 16px"]},"c":[{"tag":"h2","a":{"id":["work-title"],"style":["margin: 0; line-height: 0.9"]},"c":[{"tag":"span","a":{"class":["disp"],"data-scramble":["1"],"style":["font-size: clamp(48px, 7vw, 112px)"]},"c":[{"t":["SELECTED "]}]},{"tag":"span","a":{"class":["serif"],"data-scramble":["1"],"style":["font-size: clamp(52px, 7.5vw, 120px); color: ",{"e":"accent"}]},"c":[{"t":["work"]}]}]},{"tag":"p","a":{"style":["margin: 0; display: flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 500; color: ",{"e":"muted"}]},"c":[{"tag":"span","a":{"style":["background: ",{"e":"accent"},"; color: #FFFFFF; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.04em; padding: 5px 10px; border-radius: 999px"]},"c":[{"t":["100%"]}]},{"t":["기여도 100%인 작업물만 선별해 담았습니다."]}]}]},{"tag":"div","a":{"role":["group"],"aria-label":["프로젝트 필터"],"style":["display: flex; flex-wrap: wrap; gap: 8px"]},"c":[{"for":[{"e":"filters"}],"as":"f","c":[{"tag":"button","a":{"type":["button"],"data-sfx":["tick"],"class":["chip"],"onClick":[{"e":"f.pick"}],"aria-pressed":[{"e":"f.pressed"}],"style":[{"e":"f.style"}]},"c":[{"t":[{"e":"f.label"}]}]}]}]}]},{"tag":"div","a":{"onMouseMove":[{"e":"onWorkMove"}],"onMouseLeave":[{"e":"onWorkLeave"}],"style":["display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: clamp(20px, 2.4vw, 32px)"]},"c":[{"for":[{"e":"projects"}],"as":"p","c":[{"tag":"a","a":{"href":["#work"],"data-sfx":["pop"],"onClick":[{"e":"p.open"}],"class":["card reveal"],"style":["text-decoration: none; color: ",{"e":"fg"},"; display: flex; flex-direction: column; gap: 16px"]},"c":[{"tag":"div","a":{"style":[{"e":"p.thumbStyle"}]},"c":[{"if":[{"e":"p.hasThumb"}],"c":[{"tag":"img","a":{"src":[{"e":"p.thumb"}],"alt":[],"loading":["lazy"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: ",{"e":"p.thumbPos"}]},"c":[]}]},{"if":[{"e":"p.noThumb"}],"c":[{"tag":"span","a":{"class":["thumb-mark disp"],"aria-hidden":["true"],"style":["font-size: clamp(80px, 9vw, 140px); line-height: 1"]},"c":[{"t":[{"e":"p.mark"}]}]},{"tag":"span","a":{"style":["position: absolute; left: 16px; bottom: 14px; font-size: 11px; letter-spacing: 0.08em; opacity: .8"]},"c":[{"t":["[PROJECT IMAGE]"]}]}]},{"tag":"span","a":{"style":["position: absolute; top: 14px; left: 16px; display: flex; flex-wrap: wrap; gap: 6px"]},"c":[{"for":[{"e":"p.tags"}],"as":"tg","c":[{"tag":"span","a":{"style":["font-size: 12px; font-weight: 700; letter-spacing: 0.1em; padding: 6px 10px; border-radius: 999px; background: rgba(255,255,255,.92); color: #111111"]},"c":[{"t":[{"e":"tg.label"}]}]}]}]}]},{"tag":"div","a":{"style":["display: flex; justify-content: space-between; align-items: flex-start; gap: 16px"]},"c":[{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 4px"]},"c":[{"tag":"span","a":{"style":["font-size: 20px; font-weight: 700"]},"c":[{"t":[{"e":"p.title"}]}]},{"tag":"span","a":{"style":["font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":[{"e":"p.meta"}]}]}]},{"tag":"span","a":{"class":["go"],"aria-hidden":["true"],"style":["flex: none; width: 44px; height: 44px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; display: flex; align-items: center; justify-content: center"]},"c":[{"tag":"svg","a":{"width":["18"],"height":["18"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[{"tag":"path","a":{"d":["M5 12h14M13 6l6 6-6 6"]},"c":[]}]}]}]}]}]}]},{"if":[{"e":"noProjects"}],"c":[{"tag":"p","a":{"style":["margin: 0; padding: 72px 24px; border: 1px dashed ",{"e":"line"},"; border-radius: 22px; text-align: center; font-size: 15px; color: ",{"e":"muted"}]},"c":[{"t":["이 카테고리의 작업물은 곧 업데이트될 예정이에요."]}]}]}]},{"tag":"section","a":{"id":["about"],"aria-labelledby":["about-title"],"style":["border-top: 1px solid ",{"e":"line"}]},"c":[{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(64px, 9vw, 128px) clamp(20px, 5vw, 72px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: clamp(32px, 5vw, 72px); align-items: center"]},"c":[{"tag":"div","a":{"class":["reveal"],"style":["position: relative; aspect-ratio: 4 / 5; max-height: 640px; border-radius: 28px; overflow: hidden; background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 38%), #1a1a1a url(images3/e7fbc2d43d59.jpg) center / cover no-repeat; color: #FFFFFF; padding: 36px; display: flex; flex-direction: column; justify-content: flex-start"],"role":["img"],"aria-label":["조희정 흑백 프로필 사진"]},"c":[{"tag":"div","a":{},"c":[{"tag":"p","a":{"style":["margin: 0 0 8px; font-size: 15px"]},"c":[{"t":["Hello,"]}]},{"tag":"p","a":{"style":["margin: 0; line-height: 1.05"]},"c":[{"tag":"span","a":{"class":["serif"],"style":["font-size: clamp(48px, 5.6vw, 84px)"]},"c":[{"t":["I’m "]}]},{"tag":"span","a":{"style":["font-size: clamp(44px, 5.2vw, 78px); font-weight: 800; letter-spacing: -0.04em"]},"c":[{"t":["조희정"]}]}]}]}]},{"tag":"div","a":{"class":["reveal"],"style":["display: flex; flex-direction: column; gap: 28px"]},"c":[{"tag":"p","a":{"data-scramble":["1"],"style":["margin: 0; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.16em; color: ",{"e":"accent"}]},"c":[{"t":["ABOUT ME"]}]},{"tag":"h2","a":{"id":["about-title"],"style":["margin: 0; font-size: clamp(32px, 3.6vw, 52px); line-height: 1.25; font-weight: 700; letter-spacing: -0.02em"]},"c":[{"t":["취향을 읽고,"]},{"tag":"br","a":{},"c":[]},{"t":["브랜드의 서사를 쌓는 디자이너"]}]},{"tag":"p","a":{"style":["margin: 0; font-size: 17px; line-height: 1.8; color: ",{"e":"muted"}]},"c":[{"t":["e스포츠 대회 운영 플랫폼 배틀리카와 피지엠파트너스에서 대회 키비주얼과 로고, OAP, SNS 홍보물, MD, 리브랜딩까지 게임 · 엔터테인먼트 분야의 그래픽 디자인을 맡아 왔습니다. 디자인을 시작할 때 가장 먼저 보는 것은 타깃의 취향과 문화입니다."]}]},{"tag":"p","a":{"style":["margin: 0; font-size: 17px; line-height: 1.8; color: ",{"e":"muted"}]},"c":[{"t":["WESL 리브랜딩에서는 참가자 서베이로 ‘스토리와 무게감이 살아 있는 프로 무대 감성’이라는 인사이트를 찾아 로고와 전용 서체, 컬러 시스템, 브랜드 가이드까지 정립했습니다. ZETPL에서는 앱 스토어부터 PC방 런처, 키오스크, 매장 DID까지 하나의 톤앤매너로 이어지도록 스타일 가이드와 디자인 시스템을 설계했습니다."]}]},{"tag":"p","a":{"style":["margin: 0; font-size: 17px; line-height: 1.8; color: ",{"e":"muted"}]},"c":[{"t":["하나의 키비주얼이 온라인과 현장 곳곳으로 흔들림 없이 확장되도록, 이벤트마다 브랜드의 서사를 쌓아 가겠습니다."]}]}]}]}]},{"tag":"section","a":{"id":["resume"],"aria-labelledby":["resume-title"],"style":["background: ",{"e":"card"},"; transition: background .5s"]},"c":[{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(64px, 9vw, 128px) clamp(20px, 5vw, 72px)"]},"c":[{"tag":"h2","a":{"id":["resume-title"],"class":["reveal"],"style":["margin: 0 0 48px; line-height: 0.9"]},"c":[{"tag":"span","a":{"class":["disp"],"data-scramble":["1"],"style":["font-size: clamp(48px, 7vw, 112px)"]},"c":[{"t":["RESUME"]}]},{"tag":"span","a":{"class":["serif"],"data-scramble":["1"],"style":["font-size: clamp(52px, 7.5vw, 120px); color: ",{"e":"accent"}]},"c":[{"t":[" & skills"]}]}]},{"tag":"div","a":{"style":["display: flex; flex-wrap: wrap; gap: clamp(32px, 4vw, 64px); align-items: flex-start"]},"c":[{"tag":"div","a":{"style":["flex: 999 1 620px; min-width: 0; display: flex; flex-direction: column"]},"c":[{"tag":"div","a":{"style":["display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 8px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 24px; font-weight: 700"]},"c":[{"t":["Experience"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2024.07 – 2026.10"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["주식회사 피지엠파트너스"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인팀 · 책임 디자이너 (UI/UX)"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["2년 4개월 · 정규직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2022.03 – 2024.07"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["주식회사 배틀리카"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인팀 · 그래픽 디자인"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["2년 5개월 · 정규직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2021.04 – 2021.09"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["주식회사 피엠그로우"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인 · 선임연구원"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["6개월 · 정규직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: none; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2020.10 – 2021.03"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["더하이컴퍼니"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["기획/디자인 · 매니저"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["6개월 · 계약직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2019.05 – 2020.09"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["주식회사 나로아이엔씨"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인 · 대리"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["1년 5개월 · 정규직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2018.02 – 2019.05"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["주식회사 더하이컴퍼니"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인 · 주임"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["1년 4개월 · 정규직"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; border-bottom: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2015.04 – 2016.07"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["디자인 에이전시 더하이"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["디자인 사원 · 사무보조 사원"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["1년 5개월 · 정규직/계약직"]}]}]},{"tag":"div","a":{"style":["display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 56px 0 8px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 24px; font-weight: 700"]},"c":[{"t":["Activities"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2026.10 –"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["AQRA"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["e스포츠 팀 · 디자이너"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["진행 중"]}]},{"tag":"p","a":{"style":["margin: 4px 0 0; flex: 1 1 100%; font-size: 14px; line-height: 1.7; color: ",{"e":"muted"}]},"c":[{"t":["팀 로고 제작, 팀 관련 이미지 작업, 팀 브랜딩"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2024.03 – 2026.04"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["VEC"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["e스포츠 팀 · 디자이너"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["2년 2개월"]}]},{"tag":"p","a":{"style":["margin: 4px 0 0; flex: 1 1 100%; font-size: 14px; line-height: 1.7; color: ",{"e":"muted"}]},"c":[{"t":["팀 관련 이미지 작업, 팀 브랜딩"]}]}]},{"tag":"article","a":{"class":["reveal"],"style":["border-top: 1px solid ",{"e":"fg"},"; border-bottom: 1px solid ",{"e":"fg"},"; padding: 22px 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 24px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["flex: 0 0 280px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: ",{"e":"accent"}]},"c":[{"t":["2024.02 –"]}]},{"tag":"h4","a":{"style":["margin: 0; flex: 1 1 200px; font-size: 19px; font-weight: 700"]},"c":[{"t":["KOV"]}]},{"tag":"span","a":{"style":["flex: 0 1 200px; font-size: 14px"]},"c":[{"t":["발로란트 디스코드 커뮤니티 · 디자이너"]}]},{"tag":"span","a":{"style":["flex: 0 0 140px; text-align: right; font-size: 14px; color: ",{"e":"muted"}]},"c":[{"t":["진행 중"]}]},{"tag":"p","a":{"style":["margin: 4px 0 0; flex: 1 1 100%; font-size: 14px; line-height: 1.7; color: ",{"e":"muted"}]},"c":[{"t":["서버 관리 이미지 제작, 서버 개최 대회 브랜딩"]}]}]}]},{"tag":"aside","a":{"class":["reveal"],"aria-label":["스킬과 학력"],"style":["flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 32px"]},"c":[{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 22px; font-weight: 700"]},"c":[{"t":["Skills"]}]},{"tag":"ul","a":{"class":["chips"],"data-sfx-list":["blip"],"aria-label":["스킬"],"style":["list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px"]},"c":[{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#UI_디자인"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#UX_디자인"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#UX_기획"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#브랜드_구현"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#브랜드_관리"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#브랜드_콘텐츠"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#디자인_사고"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#디자인_연구"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#이벤트_기획"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#방송"]}]}]}]},{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 22px; font-weight: 700"]},"c":[{"t":["Tools"]}]},{"tag":"ul","a":{"data-sfx-list":["blip"],"aria-label":["사용 툴"],"style":["list-style: none; margin: 0; padding: 20px; background: #111111; border-radius: 22px; display: flex; flex-wrap: wrap; gap: 12px"]},"c":[{"tag":"li","a":{"class":["tool-ic"],"data-tip":["Figma"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images2/86a8fddf15db.svg"],"alt":["Figma"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["Adobe Illustrator"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images2/5313d8ef5920.svg"],"alt":["Adobe Illustrator"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["Adobe Photoshop"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images2/882160b04d32.svg"],"alt":["Adobe Photoshop"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["Adobe After Effects"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images2/6ce1441ca1b1.svg"],"alt":["Adobe After Effects"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["Adobe Premiere Pro"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images2/838f66a7a59d.svg"],"alt":["Adobe Premiere Pro"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["HTML"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images3/f7370a32d2d6.svg"],"alt":["HTML"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]},{"tag":"li","a":{"class":["tool-ic"],"data-tip":["CSS"],"style":["width: 56px; height: 56px"]},"c":[{"tag":"img","a":{"src":["images1/4ab2f77c5991.svg"],"alt":["CSS"],"style":["display: block; width: 100%; height: 100%"]},"c":[]}]}]},{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 12px 0 0; font-size: 18px; font-weight: 700"]},"c":[{"t":["Collaboration"]}]},{"tag":"ul","a":{"class":["chips"],"data-sfx-list":["blip"],"aria-label":["협업 툴"],"style":["list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px"]},"c":[{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["Jira"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["Slack"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["Notion"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["Google Workspace"]}]}]}]},{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 22px; font-weight: 700"]},"c":[{"t":["Strength"]}]},{"tag":"ul","a":{"class":["chips"],"data-sfx-list":["blip"],"aria-label":["강점"],"style":["list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px"]},"c":[{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#타깃_인사이트"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#브랜드_스토리텔링"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; background: ",{"e":"accent"},"; color: #FFFFFF; font-size: 14px"]},"c":[{"t":["#브랜드_시스템_구축"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#브랜드_가이드"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#톤앤매너_일관성"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#온·오프라인_확장"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#의사소통"]}]},{"tag":"li","a":{"style":["padding: 7px 14px; border-radius: 999px; border: 1px solid ",{"e":"fg"},"; font-size: 14px"]},"c":[{"t":["#이해관계_조율"]}]}]}]},{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"h3","a":{"data-scramble":["1"],"style":["margin: 0; font-size: 22px; font-weight: 700"]},"c":[{"t":["Education"]}]},{"tag":"div","a":{"style":["background: #111111; color: #FFFFFF; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 8px"]},"c":[{"tag":"span","a":{"style":["align-self: flex-start; background: rgb(255, 255, 255); color: rgb(17, 17, 17); font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px"]},"c":[{"t":["2021.03 – "]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: 0.7"]},"c":[{"t":["고려사이버대학교"]}]},{"tag":"span","a":{"style":["font-size: 17px; font-weight: 700"]},"c":[{"t":["디자인공학과 · 학사 재학 중 (졸업 예정)"]}]}]},{"tag":"div","a":{"style":["background: #111111; color: #FFFFFF; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 8px"]},"c":[{"tag":"span","a":{"style":["align-self: flex-start; background: #FFFFFF; color: #111111; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px"]},"c":[{"t":["2019.12"]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: .7"]},"c":[{"t":["교육"]}]},{"tag":"span","a":{"style":["font-size: 17px; font-weight: 700"]},"c":[{"t":["프리미어 · 애프터이펙트 영상 편집 과정"]}]}]},{"tag":"div","a":{"style":["background: #111111; color: #FFFFFF; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; gap: 8px"]},"c":[{"tag":"span","a":{"style":["align-self: flex-start; background: #FFFFFF; color: #111111; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px"]},"c":[{"t":["2017.12"]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: .7"]},"c":[{"t":["교육"]}]},{"tag":"span","a":{"style":["font-size: 17px; font-weight: 700"]},"c":[{"t":["스마트기기 UX/UI 디자인 취업과정"]}]}]}]}]}]}]}]}]},{"tag":"section","a":{"id":["contact"],"aria-labelledby":["contact-title"],"style":["background: #0E0E10; color: #FFFFFF; overflow: hidden"]},"c":[{"tag":"div","a":{"aria-hidden":["true"],"style":["overflow: hidden; padding: 28px 0; border-bottom: 1px solid rgba(255,255,255,.15)"]},"c":[{"tag":"div","a":{"class":["marquee rev serif"],"style":["gap: 48px; font-size: clamp(40px, 5vw, 72px); white-space: nowrap; color: ",{"e":"accent2"}]},"c":[{"tag":"span","a":{},"c":[{"t":["Let’s make something bold ✶ Let’s make something bold ✶ Let’s make something bold ✶"]}]},{"tag":"span","a":{},"c":[{"t":["Let’s make something bold ✶ Let’s make something bold ✶ Let’s make something bold ✶"]}]}]}]},{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(64px, 9vw, 120px) clamp(20px, 5vw, 72px) 40px; display: flex; flex-direction: column; gap: 56px"]},"c":[{"tag":"h2","a":{"id":["contact-title"],"class":["reveal"],"style":["margin: 0; line-height: 0.88"]},"c":[{"tag":"span","a":{"class":["disp"],"data-scramble":["1"],"style":["display: block; font-size: clamp(64px, 11vw, 180px)"]},"c":[{"t":["LET’S WORK"]}]},{"tag":"span","a":{"class":["serif"],"data-scramble":["1"],"style":["display: block; font-size: clamp(64px, 11vw, 180px); color: ",{"e":"accent2"}]},"c":[{"t":["together"]}]}]},{"tag":"div","a":{"style":["display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px"]},"c":[{"tag":"a","a":{"href":["mailto:99.25.december@gmail.com"],"data-sfx":["pop"],"class":["contact-card"],"style":["text-decoration: none; background: #FFFFFF; color: #111111; border-radius: 22px; padding: 24px; min-height: 160px; display: flex; flex-direction: column; justify-content: space-between"]},"c":[{"tag":"svg","a":{"width":["32"],"height":["32"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["1.8"],"stroke-linecap":["round"],"stroke-linejoin":["round"],"aria-hidden":["true"]},"c":[{"tag":"rect","a":{"x":["3"],"y":["5"],"width":["18"],"height":["14"],"rx":["2"]},"c":[]},{"tag":"path","a":{"d":["M3 7l9 6 9-6"]},"c":[]}]},{"tag":"span","a":{"style":["font-size: 15px; font-weight: 500"]},"c":[{"t":["Email"]},{"tag":"br","a":{},"c":[]},{"tag":"span","a":{"style":["font-size: 14px; color: #555555"]},"c":[{"t":["99.25.december@gmail.com"]}]}]}]},{"tag":"a","a":{"href":["tel:01041052849"],"data-sfx":["pop"],"class":["contact-card"],"style":["text-decoration: none; background: ",{"e":"accent"},"; color: #FFFFFF; border-radius: 22px; padding: 24px; min-height: 160px; display: flex; flex-direction: column; justify-content: space-between"]},"c":[{"tag":"svg","a":{"width":["32"],"height":["32"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["1.8"],"stroke-linecap":["round"],"stroke-linejoin":["round"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"]},"c":[]}]},{"tag":"span","a":{"style":["font-size: 15px; font-weight: 500"]},"c":[{"t":["Phone"]},{"tag":"br","a":{},"c":[]},{"tag":"span","a":{"style":["font-size: 14px; opacity: 0.85"]},"c":[{"t":["010-4105-2849"]}]}]}]}]},{"tag":"footer","a":{"style":["display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; border-top: 1px solid rgba(255,255,255,.15); padding-top: 24px; font-size: 14px; color: #A8A8B0"]},"c":[{"tag":"span","a":{},"c":[{"t":["© 2026 조희정. All rights reserved."]}]},{"tag":"a","a":{"href":["#top"],"data-sfx":["tick"],"style":["text-decoration: none; color: #FFFFFF"]},"c":[{"t":["Back to top ↑"]}]}]}]}]},{"if":[{"e":"detailOpen"}],"c":[{"tag":"div","a":{"class":["pd"],"role":["dialog"],"aria-modal":["true"],"aria-labelledby":["pd-title"],"tabIndex":["-1"],"ref":[{"e":"detailRef"}],"onKeyDown":[{"e":"onDetailKey"}],"style":["position: fixed; inset: 0; z-index: 70; background: ",{"e":"d.bg"},"; color: ",{"e":"d.fg"},"; overflow-y: auto; overscroll-behavior: contain; outline: none"]},"c":[{"tag":"div","a":{"style":["position: sticky; top: 0; z-index: 2; background: ",{"e":"d.bg"},"; border-bottom: 1px solid ",{"e":"d.line"}]},"c":[{"tag":"div","a":{"style":["max-width: 1440px; margin: 0 auto; padding: 14px clamp(20px, 5vw, 72px); display: flex; align-items: center; justify-content: space-between; gap: 16px"]},"c":[{"tag":"button","a":{"type":["button"],"class":["pd-btn"],"data-sfx":["tick"],"onClick":[{"e":"closeDetail"}],"style":["display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid ",{"e":"d.fg"},"; background: transparent; color: ",{"e":"d.fg"},"; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; cursor: pointer"]},"c":[{"tag":"svg","a":{"width":["16"],"height":["16"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2"],"stroke-linecap":["round"],"stroke-linejoin":["round"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M19 12H5M11 18l-6-6 6-6"]},"c":[]}]},{"t":["\n            Back to work\n          "]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.12em; color: ",{"e":"d.muted"}]},"c":[{"t":[{"e":"d.index"}," / ",{"e":"d.total"}]}]},{"tag":"button","a":{"type":["button"],"class":["pd-btn"],"data-sfx":["tick"],"onClick":[{"e":"closeDetail"}],"aria-label":["프로젝트 상세 닫기"],"style":["width: 44px; height: 44px; border-radius: 999px; border: none; background: ",{"e":"d.fg"},"; color: ",{"e":"d.bg"},"; display: flex; align-items: center; justify-content: center; cursor: pointer"]},"c":[{"tag":"svg","a":{"width":["18"],"height":["18"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2.2"],"stroke-linecap":["round"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M6 6l12 12M18 6L6 18"]},"c":[]}]}]}]}]},{"tag":"article","a":{"style":["max-width: 1440px; margin: 0 auto; padding: clamp(40px, 6vw, 88px) clamp(20px, 5vw, 72px) 0"]},"c":[{"tag":"header","a":{"style":["display: flex; flex-direction: column; gap: 28px"]},"c":[{"tag":"div","a":{"class":["pd-in"],"style":["display: flex; flex-wrap: wrap; gap: 10px; animation-delay: .1s"]},"c":[{"for":[{"e":"d.tags"}],"as":"tg","c":[{"tag":"span","a":{"style":["background: ",{"e":"accent"},"; color: #FFFFFF; font-family: 'Archivo', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; padding: 7px 14px; border-radius: 999px"]},"c":[{"t":[{"e":"tg.label"}]}]}]}]},{"tag":"h2","a":{"id":["pd-title"],"class":["pd-in"],"style":["margin: 0; font-size: clamp(40px, 6.4vw, 104px); line-height: 1.02; font-weight: 800; letter-spacing: -0.04em; max-width: 1100px; animation-delay: .18s"]},"c":[{"t":[{"e":"d.title"}]}]},{"tag":"dl","a":{"class":["pd-in"],"style":["margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 20px 32px; border-top: 1px solid ",{"e":"d.fg"},"; padding-top: 24px; animation-delay: .26s"]},"c":[{"if":[{"e":"d.client"}],"c":[{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 6px"]},"c":[{"tag":"dt","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; color: ",{"e":"d.muted"}]},"c":[{"t":["CLIENT"]}]},{"tag":"dd","a":{"style":["margin: 0; font-size: 17px; font-weight: 600"]},"c":[{"t":[{"e":"d.client"}]}]}]}]},{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 6px"]},"c":[{"tag":"dt","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; color: ",{"e":"d.muted"}]},"c":[{"t":["PERIOD"]}]},{"tag":"dd","a":{"style":["margin: 0; font-size: 17px; font-weight: 600"]},"c":[{"t":[{"e":"d.period"}]}]}]}]}]},{"tag":"div","a":{"class":["pd-in"],"style":[{"e":"d.heroStyle"},"; margin-top: clamp(32px, 4vw, 56px); animation-delay: .34s"]},"c":[{"if":[{"e":"d.hasHero"}],"c":[{"tag":"img","a":{"src":[{"e":"d.hero"}],"alt":[{"e":"d.heroAlt"}],"style":["position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"]},"c":[]}]},{"if":[{"e":"d.noHero"}],"c":[{"tag":"span","a":{"class":["disp"],"aria-hidden":["true"],"style":["font-size: clamp(120px, 18vw, 300px); line-height: 1"]},"c":[{"t":[{"e":"d.mark"}]}]},{"tag":"span","a":{"style":["position: absolute; left: 24px; bottom: 20px; font-size: 12px; letter-spacing: 0.08em; opacity: .8"]},"c":[{"t":["[메인 이미지 · 1920×1080]"]}]}]}]},{"tag":"section","a":{"aria-label":["프로젝트 개요"],"class":["reveal"],"style":["display: flex; flex-wrap: wrap; gap: 32px clamp(32px, 6vw, 96px); padding: clamp(56px, 7vw, 104px) 0"]},"c":[{"tag":"h3","a":{"style":["margin: 0; flex: 0 0 240px; font-family: 'Archivo', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 0.16em; color: ",{"e":"accent"}]},"c":[{"t":["OVERVIEW"]}]},{"tag":"div","a":{"style":["flex: 1 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 40px"]},"c":[{"tag":"p","a":{"style":["margin: 0; font-size: clamp(20px, 2vw, 28px); line-height: 1.6; font-weight: 500"]},"c":[{"t":[{"e":"d.overview"}]}]},{"tag":"div","a":{"style":["display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"h4","a":{"style":["margin: 0; font-family: 'Archivo', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: ",{"e":"d.muted"}]},"c":[{"t":["SCOPE"]}]},{"tag":"ul","a":{"class":["chips"],"style":["list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px"]},"c":[{"for":[{"e":"d.scope"}],"as":"sc","c":[{"tag":"li","a":{"style":["padding: 9px 16px; border: 1px solid ",{"e":"d.fg"},"; border-radius: 999px; font-size: 14px; font-weight: 500"]},"c":[{"t":[{"e":"sc"}]}]}]}]}]}]}]},{"if":[{"e":"d.hasSummary"}],"c":[{"tag":"section","a":{"aria-label":["Summary"],"style":["display: flex; flex-wrap: wrap; gap: 32px clamp(32px, 6vw, 96px); padding: 0 0 clamp(56px, 7vw, 104px)"]},"c":[{"tag":"h3","a":{"style":["margin: 0; flex: 0 0 240px; font-family: 'Archivo', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 0.16em; color: ",{"e":"accent"}]},"c":[{"t":["SUMMARY"]}]},{"tag":"dl","a":{"style":["flex: 1 1 520px; min-width: 0; margin: 0; border-top: 2px solid ",{"e":"d.fg"}]},"c":[{"for":[{"e":"d.summary"}],"as":"row","c":[{"tag":"div","a":{"style":["display: grid; grid-template-columns: minmax(110px, 180px) 1fr; gap: 16px; padding: 16px 0; border-bottom: 1px solid ",{"e":"d.line"}]},"c":[{"tag":"dt","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.1em; color: ",{"e":"d.muted"}]},"c":[{"t":[{"e":"row.k"}]}]},{"tag":"dd","a":{"style":["margin: 0; font-size: 16px; line-height: 1.6; font-weight: 500"]},"c":[{"t":[{"e":"row.v"}]}]}]}]}]}]}]},{"for":[{"e":"d.blocks"}],"as":"b","c":[{"tag":"section","a":{"aria-label":[{"e":"b.title"}],"class":["reveal"],"style":["padding: clamp(48px, 6vw, 96px) 0 0; border-top: 1px solid ",{"e":"d.line"},"; margin-top: clamp(24px, 3vw, 48px); ",{"e":"b.bandStyle"}]},"c":[{"tag":"header","a":{"style":["display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 48px; margin-bottom: clamp(24px, 3vw, 44px)"]},"c":[{"tag":"div","a":{"style":["display: flex; align-items: baseline; gap: clamp(14px, 2vw, 28px)"]},"c":[{"tag":"span","a":{"class":["serif"],"style":["font-size: clamp(28px, 3vw, 44px); color: ",{"e":"accent"}]},"c":[{"t":[{"e":"b.num"}]}]},{"tag":"h3","a":{"class":["disp"],"style":["margin: 0; font-size: clamp(40px, 6vw, 96px); line-height: 0.95; text-transform: uppercase"]},"c":[{"t":[{"e":"b.title"}]}]}]}]},{"if":[{"e":"b.hasVideo"}],"c":[{"tag":"div","a":{"style":["position: relative; aspect-ratio: 16 / 9; border-radius: 14px; overflow: hidden; margin-bottom: clamp(16px, 1.6vw, 24px); background: ",{"e":"b.card"},"; border: 1px dashed ",{"e":"d.line"}]},"c":[{"if":[{"e":"b.hasEmbed"}],"c":[{"tag":"a","a":{"href":[{"e":"b.watch"}],"target":["_blank"],"rel":["noopener noreferrer"],"aria-label":[{"e":"b.title"}," 영상 YouTube에서 보기"],"style":["position: absolute; inset: 0; display: block; color: #fff; text-decoration: none"]},"c":[{"tag":"img","a":{"src":[{"e":"b.poster"}],"alt":[],"loading":["lazy"],"style":["position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"]},"c":[]},{"tag":"span","a":{"style":["position: absolute; inset: 0; background: rgba(0,0,0,0.38)"]},"c":[]},{"tag":"span","a":{"style":["position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px"]},"c":[{"tag":"svg","a":{"width":["72"],"height":["72"],"viewBox":["0 0 24 24"],"aria-hidden":["true"]},"c":[{"tag":"circle","a":{"cx":["12"],"cy":["12"],"r":["11"],"fill":["rgba(255,255,255,0.95)"]},"c":[]},{"tag":"path","a":{"d":["M10 8v8l6.5-4z"],"fill":["#111"]},"c":[]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.12em"]},"c":[{"t":["WATCH ON YOUTUBE ↗"]}]}]}]}]},{"if":[{"e":"b.noEmbed"}],"c":[{"tag":"div","a":{"style":["position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: ",{"e":"b.muted"}]},"c":[{"tag":"svg","a":{"width":["44"],"height":["44"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["1.6"],"aria-hidden":["true"]},"c":[{"tag":"circle","a":{"cx":["12"],"cy":["12"],"r":["10"]},"c":[]},{"tag":"path","a":{"d":["M10 8.5v7l6-3.5z"],"fill":["currentColor"],"stroke":["none"]},"c":[]}]},{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.12em"]},"c":[{"t":["VIDEO · 방송 영상이 들어갈 자리입니다"]}]}]}]}]}]},{"if":[{"e":"b.isGrid"}],"c":[{"tag":"div","a":{"style":[{"e":"b.gridStyle"}]},"c":[{"for":[{"e":"b.images"}],"as":"im","c":[{"tag":"figure","a":{"class":["pin"],"style":["margin: 0 0 clamp(16px, 1.6vw, 24px); break-inside: avoid; display: flex; flex-direction: column; gap: 10px"]},"c":[{"tag":"button","a":{"type":["button"],"class":["pin-btn"],"data-sfx":["tick"],"onClick":[{"e":"im.open"}],"aria-label":[{"e":"im.label"}],"style":["all: unset; display: block; position: relative; cursor: zoom-in; border-radius: ",{"e":"b.radius"},"; overflow: hidden; background: ",{"e":"b.card"}]},"c":[{"tag":"img","a":{"src":[{"e":"im.src"}],"alt":[{"e":"im.cap"}],"loading":["lazy"],"style":["display: block; width: 100%; ",{"e":"im.imgStyle"}]},"c":[]},{"if":[{"e":"im.cut"}],"c":[{"tag":"span","a":{"style":["position: absolute; left: 0; right: 0; bottom: 0; height: 120px; background: linear-gradient(transparent, rgba(0,0,0,.55)); display: flex; align-items: flex-end; justify-content: center; padding-bottom: 14px; color: #FFFFFF; font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.1em"]},"c":[{"t":["VIEW FULL ↓"]}]}]}]},{"if":[{"e":"b.showCap"}],"c":[{"tag":"figcaption","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: ",{"e":"b.muted"}]},"c":[{"t":[{"e":"im.cap"}]}]}]}]}]}]}]},{"if":[{"e":"b.isCards"}],"c":[{"tag":"div","a":{"style":["display: grid; grid-template-columns: ",{"e":"b.cardCols"},"; gap: clamp(16px, 2vw, 24px)"]},"c":[{"for":[{"e":"b.cards"}],"as":"c","c":[{"tag":"article","a":{"style":["display: flex; flex-direction: column; border-radius: 22px; overflow: hidden; background: ",{"e":"d.card"}]},"c":[{"tag":"img","a":{"src":[{"e":"c.img"}],"alt":[{"e":"c.title"}],"loading":["lazy"],"style":["display: block; width: 100%; aspect-ratio: ",{"e":"b.cardRatio"},"; object-fit: cover"]},"c":[]},{"tag":"div","a":{"style":["padding: 22px 24px 26px; display: flex; flex-direction: column; gap: 10px"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; color: ",{"e":"accent"}]},"c":[{"t":[{"e":"c.label"}]}]},{"tag":"h4","a":{"style":["margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em"]},"c":[{"t":[{"e":"c.title"}]}]},{"tag":"p","a":{"style":["margin: 0; font-size: 15px; line-height: 1.7; color: ",{"e":"d.muted"}]},"c":[{"t":[{"e":"c.text"}]}]}]}]}]}]}]},{"if":[{"e":"b.isPalette"}],"c":[{"tag":"div","a":{"style":["display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 12px"]},"c":[{"for":[{"e":"b.colors"}],"as":"cl","c":[{"tag":"div","a":{"style":[{"e":"cl.style"}]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.08em"]},"c":[{"t":[{"e":"cl.name"}]}]},{"tag":"span","a":{"style":["display: flex; flex-direction: column; gap: 4px"]},"c":[{"tag":"span","a":{"class":["disp"],"style":["font-size: clamp(22px, 2.2vw, 30px)"]},"c":[{"t":[{"e":"cl.hex"}]}]},{"tag":"span","a":{"style":["font-size: 12px; opacity: .8"]},"c":[{"t":[{"e":"cl.note"}]}]}]}]}]}]},{"if":[{"e":"b.hasFonts"}],"c":[{"tag":"ul","a":{"style":["list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 12px"]},"c":[{"for":[{"e":"b.fonts"}],"as":"ft","c":[{"tag":"li","a":{"style":["border: 1px solid ",{"e":"d.line"},"; border-radius: 18px; padding: 20px 22px; display: flex; flex-direction: column; gap: 6px"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; color: ",{"e":"d.muted"}]},"c":[{"t":[{"e":"ft.role"}]}]},{"tag":"span","a":{"style":["font-size: 22px; font-weight: 800"]},"c":[{"t":[{"e":"ft.name"}]}]},{"tag":"span","a":{"style":["font-size: 13px; color: ",{"e":"d.muted"}]},"c":[{"t":[{"e":"ft.note"}]}]}]}]}]}]}]}]}]},{"if":[{"e":"d.noBlocks"}],"c":[{"tag":"div","a":{"style":["display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: clamp(16px, 2vw, 28px)"]},"c":[{"tag":"div","a":{"class":["reveal"],"style":[{"e":"d.galA"}]},"c":[{"tag":"span","a":{"style":["font-size: 12px; letter-spacing: 0.08em; opacity: .75"]},"c":[{"t":["[이미지 02]"]}]}]},{"tag":"div","a":{"class":["reveal"],"style":[{"e":"d.galB"}]},"c":[{"tag":"span","a":{"style":["font-size: 12px; letter-spacing: 0.08em; opacity: .75"]},"c":[{"t":["[이미지 03]"]}]}]}]}]},{"if":[{"e":"d.noBlocks"}],"c":[{"tag":"div","a":{"class":["reveal"],"style":[{"e":"d.galC"}]},"c":[{"tag":"span","a":{"style":["font-size: 12px; letter-spacing: 0.08em; opacity: .75"]},"c":[{"t":["[이미지 04 · 와이드]"]}]}]}]},{"tag":"nav","a":{"aria-label":["다른 프로젝트"],"style":["display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; padding: clamp(56px, 7vw, 104px) 0 clamp(40px, 5vw, 72px)"]},"c":[{"tag":"a","a":{"href":["#work"],"class":["pd-next"],"data-sfx":["tick"],"onClick":[{"e":"d.goPrev"}],"style":["text-decoration: none; color: ",{"e":"d.fg"},"; border: 1px solid ",{"e":"d.fg"},"; border-radius: 28px; padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"span","a":{"style":["font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; color: ",{"e":"d.muted"}]},"c":[{"t":["← PREVIOUS"]}]},{"tag":"span","a":{"style":["font-size: clamp(20px, 2.2vw, 30px); font-weight: 700; letter-spacing: -0.02em"]},"c":[{"t":[{"e":"d.prevTitle"}]}]}]},{"tag":"a","a":{"href":["#work"],"class":["pd-next"],"data-sfx":["pop"],"onClick":[{"e":"d.goNext"}],"style":["text-decoration: none; background: ",{"e":"accent"},"; color: #FFFFFF; border-radius: 28px; padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 14px"]},"c":[{"tag":"span","a":{"style":["display: flex; justify-content: space-between; align-items: center; font-family: 'Archivo', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.14em"]},"c":[{"t":["NEXT PROJECT\n              "]},{"tag":"svg","a":{"class":["pd-arrow"],"width":["28"],"height":["28"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2"],"stroke-linecap":["round"],"stroke-linejoin":["round"],"aria-hidden":["true"]},"c":[{"tag":"path","a":{"d":["M5 12h14M13 6l6 6-6 6"]},"c":[]}]}]},{"tag":"span","a":{"style":["font-size: clamp(24px, 3vw, 44px); font-weight: 800; letter-spacing: -0.03em"]},"c":[{"t":[{"e":"d.nextTitle"}]}]}]}]}]}]}]},{"tag":"div","a":{"class":["cur"],"ref":[{"e":"cursorRef"}],"aria-hidden":["true"]},"c":[{"tag":"div","a":{"class":[{"e":"curClass"}],"style":["background: ",{"e":"accent"},"; box-shadow: 0 12px 30px rgba(0,0,0,.18)"]},"c":[{"tag":"svg","a":{"width":["20"],"height":["20"],"viewBox":["0 0 24 24"],"fill":["none"],"stroke":["currentColor"],"stroke-width":["2.2"],"stroke-linecap":["round"],"stroke-linejoin":["round"]},"c":[{"tag":"path","a":{"d":["M5 12h14M13 6l6 6-6 6"]},"c":[]}]},{"tag":"span","a":{},"c":[{"t":["VIEW"]},{"tag":"br","a":{},"c":[]},{"t":["PROJECT"]}]}]}]}]}];
var PROPS = {"accent": "#2340FF", "startDark": false, "hero": "Classic"};
// ---- Tiny renderer for the page template (sc-if / sc-for / {{bindings}}) on top of Preact ----
var h = preact.h, prender = preact.render;

function lookup(scope, path) {
  if (path === 'true') return true;
  if (path === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
  var ps = path.split('.'), v = scope[ps[0]];
  for (var i = 1; i < ps.length && v != null; i++) v = v[ps[i]];
  return v;
}
function evalParts(pp, scope, raw) {
  if (pp === true) return true;
  if (raw && pp.length === 1 && typeof pp[0] === 'object') return lookup(scope, pp[0].e);
  var out = '';
  for (var i = 0; i < pp.length; i++) {
    var p = pp[i];
    if (typeof p === 'string') out += p;
    else { var v = lookup(scope, p.e); out += v == null || v === false ? '' : String(v); }
  }
  return out;
}
function renderNodes(nodes, scope, out, keyBase) {
  for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, out, keyBase);
  return out;
}
function renderNode(n, scope, out, keyBase) {
  if (n.t) { out.push(evalParts(n.t, scope, false)); return; }
  if (n.if) { if (evalParts(n.if, scope, true)) renderNodes(n.c, scope, out, keyBase); return; }
  if (n.for) {
    var list = evalParts(n.for, scope, true) || [];
    for (var j = 0; j < list.length; j++) {
      var item = list[j], sub = Object.create(scope);
      sub[n.as] = item;
      var k = (item && item.id != null ? item.id : j);
      var kids = renderNodes(n.c, sub, [], null);
      for (var q = 0; q < kids.length; q++) {
        var kid = kids[q];
        if (kid && typeof kid === 'object' && kid.key == null) kid.key = (keyBase || '') + k + ':' + q;
        out.push(kid);
      }
    }
    return;
  }
  var props = {};
  for (var name in n.a) {
    var pp = n.a[name];
    var raw = /^on[A-Z]/.test(name) || name === 'ref';
    var v = evalParts(pp, scope, true);
    if (!raw && typeof v !== 'string' && typeof v !== 'boolean' && v != null) v = String(v);
    if (raw && typeof v !== 'function') continue;
    props[name] = v;
  }
  out.push(h(n.tag, props, renderNodes(n.c, scope, [], null)));
}

function DCLogic(props) { this.props = props || {}; this.state = {}; }
DCLogic.prototype.setState = function (u, cb) {
  var prev = this.state;
  this.state = Object.assign({}, prev, typeof u === 'function' ? u(prev, this.props) : u);
  this.__update(prev);
  if (cb) cb.call(this);
};
DCLogic.prototype.forceUpdate = function (cb) { this.__update(this.state); if (cb) cb.call(this); };

function mount(Comp, props, tpl, el) {
  var inst = new Comp(props), busy = false, pending = null;
  function paint() { document.documentElement.classList.toggle('is-dark', !!(inst.state.dark === null || inst.state.dark === undefined ? inst.props.startDark : inst.state.dark)); prender(h(preact.Fragment, null, renderNodes(tpl, inst.renderVals(), [], null)), el); }
  inst.__update = function (prev) {
    if (busy) { if (!pending) pending = prev; return; }
    busy = true;
    try {
      paint();
      if (inst.componentDidUpdate) inst.componentDidUpdate(inst.props, prev);
      while (pending) { var p = pending; pending = null; paint(); if (inst.componentDidUpdate) inst.componentDidUpdate(inst.props, p); }
    } finally { busy = false; }
  };
  busy = true;
  try { paint(); } finally { busy = false; }
  if (inst.componentDidMount) inst.componentDidMount();
  wireHistory(inst);
  return inst;
}

// ---- Browser back button closes the project detail (and #p-<id> links open one) ----
function wireHistory(inst) {
  var shown = null;
  var orig = inst.__update;
  inst.__update = function (prev) {
    orig(prev);
    var id = inst.state.openId || null;
    if (id === shown) return;
    if (id && !shown) history.pushState({ pd: id }, '', '#p-' + id);
    else if (id && shown) history.replaceState({ pd: id }, '', '#p-' + id);
    else if (!id && history.state && history.state.pd) { shown = null; history.back(); return; }
    shown = id;
  };
  window.addEventListener('popstate', function () {
    var want = history.state && history.state.pd || null;
    if (!want && inst.state.openId) {
      shown = null;
      inst.closeLb && inst.closeLb();
      inst.setState({ openId: null }, function () { if (inst.returnFocus && inst.returnFocus.focus) inst.returnFocus.focus(); });
    }
  });
  var m = /^#p-(\d+)$/.exec(location.hash);
  if (m) {
    history.replaceState(null, '', location.pathname + location.search);
    inst.setState({ openId: Number(m[1]) });
  }
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { dark: null, filter: 'all', sound: true, curOn: false, openId: null, scrolled: false };
    this.detailEl = null; this.returnFocus = null;
    this.pillsEl = null; this.cursorEl = null; this.raf = 0; this.mouse = null; this.bodies = null; this.io = null; this.lastT = 0; this.landAt = 0;
    this.ac = null; this.lastEl = null; this.lastAt = 0;
  }
  componentWillUnmount() { this.closeLb(); if (this.onResize) { window.removeEventListener('resize', this.onResize); if (window.visualViewport) window.visualViewport.removeEventListener('resize', this.onResize); } if (this.sio) this.sio.disconnect(); if (this.onScroll) document.removeEventListener('scroll', this.onScroll, true); if (this.raf) cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); if (this.ac) { try { this.ac.close(); } catch (e) {} } }
  // ---- Sound engine (Web Audio, no files) ----
  audio(create) {
    if (!this.ac && create) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ac = new AC();
      this.master = this.ac.createGain();
      this.master.gain.value = 0.32;
      this.master.connect(this.ac.destination);
    }
    if (this.ac && this.ac.state === 'suspended' && create) { this.ac.resume(); }
    return this.ac && this.ac.state === 'running' ? this.ac : null;
  }
  tone(o) {
    var ac = this.ac; if (!ac) return;
    var t = ac.currentTime + (o.delay || 0);
    var osc = ac.createOscillator(); var g = ac.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.slide || o.dur * 0.8));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.vol || 0.3, t + (o.attack || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t); osc.stop(t + o.dur + 0.02);
  }
  play(kind, n) {
    if (!this.state.sound || !this.audio(false)) return;
    var scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
    var i = (n || 0) % scale.length;
    if (kind === 'tick') { this.tone({ f: 2200, to: 1400, dur: 0.035, vol: 0.12, type: 'triangle' }); }
    else if (kind === 'pop') { this.tone({ f: 320, to: 980, dur: 0.11, slide: 0.06, vol: 0.32 }); }
    else if (kind === 'blip') { this.tone({ f: scale[i] * 1.5, dur: 0.07, vol: 0.12, type: 'triangle' }); }
    else if (kind === 'note') {
      this.tone({ f: scale[i], dur: 0.32, vol: 0.28 });
      this.tone({ f: scale[i] * 4, dur: 0.06, vol: 0.05 });
    }
    else if (kind === 'thock') { this.tone({ f: 180, to: 90, dur: 0.07, vol: 0.28 }); }
    else if (kind === 'chimeUp') { this.tone({ f: 659.25, dur: 0.18, vol: 0.22 }); this.tone({ f: 987.77, dur: 0.28, vol: 0.22, delay: 0.09 }); }
    else if (kind === 'chimeDown') { this.tone({ f: 987.77, dur: 0.18, vol: 0.22 }); this.tone({ f: 659.25, dur: 0.28, vol: 0.22, delay: 0.09 }); }
    else if (kind === 'pluck') { this.tone({ f: scale[i] * 0.5, dur: 0.22, vol: 0.26, type: 'triangle' }); }
  }
  // ---- Falling shapes: tiny circle-collider physics ----
  initBodies() {
    var ul = this.pillsEl; if (!ul) return;
    var W = ul.clientWidth;
    var k = Math.max(0.5, Math.min(1, W / 1300));
    var items = ul.children, out = [];
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var r = (parseFloat(el.getAttribute('data-r')) || 80) * k;
      el.style.width = (r * 2) + 'px'; el.style.height = (r * 2) + 'px';
      el.style.setProperty('--fs', Math.round(r * 0.3) + 'px');
      var order = [4, 1, 7, 2, 9, 0, 5, 8, 3, 6][i % 10];
      out.push({ el: el, r: r, m: r * r, x: r + ((order * 0.137 + 0.08) % 1) * (W - 2 * r), y: -r - order * r * 1.1 - 40, vx: (Math.random() - 0.5) * 120, vy: 0, a: (Math.random() - 0.5) * 0.6, inside: false, s: 0, sv: 0 });
    }
    this.bodies = out;
  }
  startSim() {
    if (!this.bodies) this.initBodies();
    var self = this;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { for (var n = 0; n < 900; n++) this.step(1 / 60); this.render(); return; }
    if (this.raf) return;
    this.lastT = 0;
    var loop = function (t) {
      var dt = self.lastT ? Math.min(0.033, (t - self.lastT) / 1000) : 1 / 60;
      self.lastT = t;
      self.step(dt / 2); self.step(dt / 2);
      self.render();
      self.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stopSim() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
  step(dt) {
    var bs = this.bodies, ul = this.pillsEl; if (!bs || !ul) return;
    var W = ul.clientWidth, H = ul.clientHeight, G = 2400, e = 0.32, i, j, b;
    for (i = 0; i < bs.length; i++) {
      b = bs[i];
      b.vy += G * dt;
      b.vx *= 0.995; b.vy *= 0.999;
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    var m = this.mouse;
    if (m && performance.now() - m.t > 160) m = null;
    if (m) {
      for (i = 0; i < bs.length; i++) {
        b = bs[i];
        var mx = b.x - m.x, my = b.y - m.y, mr = b.r + 34, md2 = mx * mx + my * my;
        if (md2 >= mr * mr || md2 < 0.01) continue;
        var md = Math.sqrt(md2), ux = mx / md, uy = my / md, ov = (mr - md) / mr;
        // spring-like push: grows with overlap, plus a share of the pointer's own motion
        var acc = ov * 15000;
        b.vx += (ux * acc + m.vx * ov * 6) * dt;
        b.vy += (uy * acc + m.vy * ov * 6 - 3200 * ov) * dt;
        // jelly squish: sideways push stretches tall, vertical push squashes
        b.sv += (Math.abs(uy) - Math.abs(ux)) * ov * 9 * dt * 60 * 0.1;
      }
    }
    for (var it = 0; it < 4; it++) {
      for (i = 0; i < bs.length; i++) {
        for (j = i + 1; j < bs.length; j++) {
          var A = bs[i], Bd = bs[j];
          var dx = Bd.x - A.x, dy = Bd.y - A.y, rs = A.r + Bd.r, d2 = dx * dx + dy * dy;
          if (d2 >= rs * rs || d2 === 0) continue;
          var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = rs - d;
          var ia = 1 / A.m, ib = 1 / Bd.m, it2 = ia + ib;
          A.x -= nx * ov * ia / it2; A.y -= ny * ov * ia / it2;
          Bd.x += nx * ov * ib / it2; Bd.y += ny * ov * ib / it2;
          var rv = (Bd.vx - A.vx) * nx + (Bd.vy - A.vy) * ny;
          if (rv < 0) {
            var jm = -(1 + e) * rv / it2;
            A.vx -= jm * nx * ia; A.vy -= jm * ny * ia;
            Bd.vx += jm * nx * ib; Bd.vy += jm * ny * ib;
            var sq = (Math.abs(ny) - Math.abs(nx)) * Math.min(0.5, -rv * 0.00035);
            A.sv += sq; Bd.sv += sq;
            var tx = -ny, ty = nx, tv = (Bd.vx - A.vx) * tx + (Bd.vy - A.vy) * ty, jt = tv * 0.08 / it2;
            A.vx += jt * tx * ia; A.vy += jt * ty * ia; Bd.vx -= jt * tx * ib; Bd.vy -= jt * ty * ib;
          }
        }
        b = bs[i];
        if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx = -b.vx * e; }
        if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx = -b.vx * e; }
        if (b.y > H - b.r) {
          if (b.vy > 900 && it === 0) this.land(b, i);
          if (b.vy > 120 && it === 0) b.sv += Math.min(0.9, b.vy * 0.0005);
          b.y = H - b.r; if (b.vy > 0) b.vy = -b.vy * e; b.vx *= 0.96;
        }
        if (b.y > b.r) b.inside = true;
        if (b.inside && b.y < b.r) { b.y = b.r; if (b.vy < 0) b.vy = -b.vy * e; }
      }
    }
    for (i = 0; i < bs.length; i++) {
      b = bs[i];
      var sp2 = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (sp2 > 2600) { b.vx *= 2600 / sp2; b.vy *= 2600 / sp2; }
      if (Math.abs(b.vx) < 6 && Math.abs(b.vy) < 30) { b.vx *= 0.6; } else { b.a += (b.vx * dt) / b.r; }
      // underdamped spring → wobbly, chewy rebound
      b.sv += (-320 * b.s - 7.5 * b.sv) * dt;
      b.s += b.sv * dt;
      if (b.s > 0.26) { b.s = 0.26; b.sv *= -0.4; }
      if (b.s < -0.2) { b.s = -0.2; b.sv *= -0.4; }
    }
  }
  land(b, i) {
    var now = Date.now(); if (now - this.landAt < 70) return; this.landAt = now;
    if (!this.state.sound || !this.audio(false)) return;
    this.tone({ f: 150 + (i % 5) * 18, to: 70, dur: 0.12, vol: 0.18 });
  }
  render() {
    var bs = this.bodies; if (!bs) return;
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      var sy = 1 - b.s, sx = 1 + b.s * 0.85;
      b.el.style.transform = 'translate3d(' + (b.x - b.r).toFixed(1) + 'px,' + (b.y - b.r).toFixed(1) + 'px,0) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ') rotate(' + b.a.toFixed(3) + 'rad)';
    }
  }
  // ---- Lightbox: built directly in the DOM so opening it never re-renders (or scrolls) the detail page ----
  openLb(src, cap, w, from) {
    if (typeof document === 'undefined') return;
    this.closeLb();
    var self = this, d = document;
    var ov = d.createElement('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', cap || '이미지');
    ov.tabIndex = -1;
    ov.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(8,8,10,.92);overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;padding:clamp(56px,6vw,80px) clamp(12px,4vw,48px);opacity:0;transition:opacity .2s ease;outline:none';
    var btn = d.createElement('button');
    btn.type = 'button'; btn.setAttribute('aria-label', '닫기'); btn.textContent = '✕';
    btn.style.cssText = 'position:fixed;top:18px;right:18px;width:48px;height:48px;border-radius:999px;border:0;background:#FFFFFF;color:#111111;font-size:22px;cursor:pointer;z-index:1';
    var img = d.createElement('img');
    img.src = src; img.alt = cap || '';
    img.style.cssText = 'display:block;max-width:min(100%,' + (w ? Math.min(w, 1600) : 1600) + 'px);width:100%;height:auto;border-radius:10px;cursor:zoom-out';
    var p = d.createElement('p');
    p.textContent = cap || '';
    p.style.cssText = 'margin:14px 0 0;color:#F3F3EF;font-size:13px;letter-spacing:.06em';
    ov.appendChild(btn); ov.appendChild(img); if (cap) ov.appendChild(p);
    ov.addEventListener('click', function (e) { e.stopPropagation(); self.closeLb(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); self.closeLb(); } });
    d.body.appendChild(ov);
    this.lbEl = ov; this.lbFrom = from || null;
    requestAnimationFrame(function () { ov.style.opacity = '1'; });
    try { ov.focus({ preventScroll: true }); } catch (err) {}
  }
  closeLb() {
    var ov = this.lbEl; if (!ov) return;
    this.lbEl = null;
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    var f = this.lbFrom; this.lbFrom = null;
    if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (err) {} }
  }
  // ---- Keep the detail page's scroll position through re-renders, re-mounts and zoom / resize ----
  bindDetail(el) {
    var self = this;
    if (el === this.detailEl) return;
    this.detailEl = el;
    if (!el) return;
    el.addEventListener('scroll', function () {
      if (Date.now() < (self.dHold || 0)) return;
      var max = el.scrollHeight - el.clientHeight;
      self.dScroll = { id: self.state.openId, top: el.scrollTop, ratio: max > 0 ? el.scrollTop / max : 0 };
    }, { passive: true });
    var saved = this.dScroll;
    if (saved && saved.id === this.state.openId && saved.top > 0) this.restoreDetail(false);
  }
  restoreDetail(byRatio) {
    var self = this, saved = this.dScroll;
    if (!saved || saved.id !== this.state.openId) return;
    this.dHold = Date.now() + 600;
    var go = function () {
      var el = self.detailEl; if (!el) return;
      var max = el.scrollHeight - el.clientHeight;
      el.scrollTop = byRatio ? Math.round(saved.ratio * max) : Math.min(saved.top, max);
    };
    go(); requestAnimationFrame(go); setTimeout(go, 120); setTimeout(go, 400);
  }
  componentDidUpdate(prevProps, prevState) {
    if (this.state.openId && this.state.openId !== (prevState && prevState.openId)) {
      if (!(prevState && prevState.openId) && typeof document !== 'undefined') this.returnFocus = document.activeElement;
      var el = this.detailEl;
      this.dScroll = null;
      if (el) { el.scrollTop = 0; try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); } }
    }
  }
  // ---- Text scramble: symbols resolve back to the original text each time a heading scrolls into view ----
  setupScramble() {
    if (typeof IntersectionObserver === 'undefined' || typeof document === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Same-font ASCII only (emoji-like glyphs fall back to other fonts and change line height)
    var pool = '!<>-_/[]{}=+*^?#%&$@ABCDEFGHKMNPRSTUVXYZ0123456789';
    var canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    var fontOf = function (el) {
      var cs = getComputedStyle(el);
      return [cs.fontStyle, cs.fontWeight, cs.fontSize, cs.fontFamily].join(' ');
    };
    // For each original letter, keep only symbols of (almost) the same width, so nothing around it shifts
    var buildMatches = function (el, text) {
      ctx.font = fontOf(el);
      var pw = [];
      for (var i = 0; i < pool.length; i++) pw.push({ c: pool[i], w: ctx.measureText(pool[i]).width });
      var cache = {}, out = [];
      for (var j = 0; j < text.length; j++) {
        var ch = text[j];
        if (ch === ' ') { out.push(null); continue; }
        if (!cache[ch]) {
          var w = ctx.measureText(ch).width, tol = Math.max(1, w * 0.06);
          var ok = pw.filter(function (p) { return Math.abs(p.w - w) <= tol && p.c !== ch; }).map(function (p) { return p.c; });
          if (ok.length < 3) ok = pw.slice().sort(function (a, b) { return Math.abs(a.w - w) - Math.abs(b.w - w); }).slice(0, 3).map(function (p) { return p.c; });
          cache[ch] = ok;
        }
        out.push(cache[ch]);
      }
      return out;
    };
    var lock = function (el) {
      var r = el.getBoundingClientRect(), cs = getComputedStyle(el), st = el.style;
      var saved = { display: st.display, width: st.width, height: st.height, whiteSpace: st.whiteSpace, overflow: st.overflow, verticalAlign: st.verticalAlign };
      if (cs.display === 'inline') { st.display = 'inline-block'; st.verticalAlign = 'baseline'; }
      st.width = r.width + 'px'; st.height = r.height + 'px'; st.whiteSpace = 'nowrap'; st.overflow = 'visible';
      return function () { for (var k in saved) st[k] = saved[k]; };
    };
    var textNode = function (el) {
      for (var i = 0; i < el.childNodes.length; i++) { var n = el.childNodes[i]; if (n.nodeType === 3 && n.nodeValue.trim()) return n; }
      return null;
    };
    var run = function (el) {
      var node = textNode(el); if (!node) return;
      if (!el.__scr || el.__scr.node !== node) el.__scr = { node: node, text: node.nodeValue, raf: 0 };
      var st = el.__scr, text = st.text, q = [];
      if (st.unlock) { st.unlock(); st.unlock = null; }
      var matches = buildMatches(el, text);
      for (var i = 0; i < text.length; i++) {
        // times in ms: each letter starts within 0–625ms and settles 170–795ms later (whole run ≈ 1.4s)
        var s = Math.random() * 625;
        q.push({ to: text[i], s: s, e: s + 170 + Math.random() * 625, c: '', swap: 0 });
      }
      cancelAnimationFrame(st.raf);
      st.unlock = lock(el);
      var t0 = 0;
      var tick = function (now) {
        if (node.parentNode !== el) { if (st.unlock) { st.unlock(); st.unlock = null; } return; }
        if (!t0) t0 = now || performance.now();
        var f = (now || performance.now()) - t0;
        var out = '', done = 0;
        for (var j = 0; j < q.length; j++) {
          var it = q[j];
          if (f >= it.e || it.to === ' ') { out += it.to; done++; }
          else if (f >= it.s) {
            // swap the symbol about every 90ms, so each one is readable for a moment
            if (!it.c || f - it.swap > 90) { var m = matches[j] || [it.to]; it.c = m[Math.floor(Math.random() * m.length)]; it.swap = f; }
            out += it.c;
          }
          else out += it.to;
        }
        if (done >= q.length) { node.nodeValue = text; if (st.unlock) { st.unlock(); st.unlock = null; } return; }
        node.nodeValue = out;
        st.raf = requestAnimationFrame(tick);
      };
      st.raf = requestAnimationFrame(tick);
    };
    this.sio = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) run(en.target); });
    }, { threshold: 0.5 });
    var els = document.querySelectorAll('[data-scramble]');
    for (var k = 0; k < els.length; k++) this.sio.observe(els[k]);
  }
  componentDidMount() {
    var selfR = this;
    this.onResize = function () { if (selfR.state.openId && selfR.dScroll) selfR.restoreDetail(true); };
    window.addEventListener('resize', this.onResize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', this.onResize);
    var self = this;
    this.setupScramble();
    this.onScroll = function (e) {
      var t = e && e.target;
      if (t && t !== document && t !== document.documentElement && t !== document.body) {
        if (t === self.detailEl || t === self.pillsEl) return;
      }
      var y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (t && t.nodeType === 1 && t !== document.documentElement && t !== document.body && t.scrollTop) y = t.scrollTop;
      var s = y > 140;
      if (s !== self.state.scrolled) self.setState({ scrolled: s });
    };
    document.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    this.onScroll();
    var tryStart = function () {
      var ul = self.pillsEl;
      if (!ul) { setTimeout(tryStart, 200); return; }
      if (!('IntersectionObserver' in window)) { self.startSim(); return; }
      self.io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) self.startSim(); else self.stopSim(); });
      }, { threshold: 0.15 });
      self.io.observe(ul);
    };
    tryStart();
  }
  findSfx(target) {
    if (!target || !target.closest) return null;
    var el = target.closest('[data-sfx]');
    if (el) return { el: el, kind: el.getAttribute('data-sfx'), n: 0 };
    var li = target.closest('[data-sfx-list] > li');
    if (li) {
      var idx = Array.prototype.indexOf.call(li.parentElement.children, li);
      return { el: li, kind: li.parentElement.getAttribute('data-sfx-list'), n: idx };
    }
    return null;
  }
  renderVals() {
    var accent = this.props.accent ?? '#2340FF';
    var dark = this.state.dark === null ? (this.props.startDark ?? false) : this.state.dark;
    var bg = dark ? '#0E0E10' : '#F3F3EF';
    var fg = dark ? '#F3F3EF' : '#111111';
    var muted = dark ? '#A8A8B0' : '#5E5E62';
    var line = dark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.12)';
    var card = dark ? '#17171A' : '#E9E9E3';
    var accent2 = '#8EA0FF';
    var self = this;

    var all = [
      { id: 30, cat: 'E-SPORTS · BRANDING', key: 'esports', keys: ['branding'], mark: 'W', title: 'WESL 브랜드 리뉴얼', meta: '2026', tone: 'dark',
        client: '', company: '', period: '2026.08 – 2026.09', role: '디자인', scope: ['BI', '브랜드 가이드', '굿즈'] },
      { id: 1, cat: 'BRANDING · UI/UX', key: 'branding', keys: ['uiux'], mark: 'Z', title: 'ZETPL 디자인', meta: '2025 – 2026', tone: 'accent',
        client: '', company: '', period: '2025.01 – 2026.10', role: '', scope: ['BI 제작', '디자인 시스템 구축', '백오피스 UI/UX 설계', '사용자 런처 기획 · 디자인', 'Kiosk 기획 · 디자인'] },
      { id: 5, cat: 'BRANDING · E-SPORTS', key: 'branding', keys: ['esports'], mark: 'B', title: '배틀리카 리브랜딩', meta: '2022', tone: 'dark',
        client: '배틀리카', company: '주식회사 배틀리카', period: '2022.04 – 2022.08', role: '리드 디자이너', scope: ['타깃 분석', 'BI 리브랜딩'] },
      { id: 31, cat: 'E-SPORTS · OAP', key: 'esports', keys: ['oap'], mark: 'S2', title: '카카오게임즈배 2024 이리 서바이벌 시즌 2', meta: '2024', tone: 'light',
        client: '', company: '', period: '2024.07 – 2024.08', role: '디자인', scope: ['KV', 'Logo', '대회 페이지', '인쇄물', '방송 송출 OAP'] },
      { id: 2, cat: 'E-SPORTS · OAP', key: 'esports', keys: ['oap'], mark: 'KV', title: '카카오게임즈배 2024 이리 서바이벌 시즌 1', meta: '2024', tone: 'dark',
        client: '카카오게임즈', company: '주식회사 배틀리카', period: '2024.04 – 2024.09', role: '리드 디자이너', scope: ['대회 KV', 'Logo', '플랫폼 대회 운영 디자인', 'SNS 홍보 이미지'] },
      { id: 15, cat: 'MD', key: 'md', mark: '✕', title: '이오몽X흑요석 콜라보 MD', meta: '2026', tone: 'dark',
        client: 'SCON', company: '외주', period: '2026.03 – 2026.04', role: '굿즈 디자인', scope: ['기획 로고', '홀로그램 엽서', '금박 책갈피', '금박 아크릴 키링', '병풍용 제목태그', '홀로그램 엽서 봉투', '시리얼 넘버 카드 · 봉투', '스토어 메인배너'] },
      { id: 40, cat: 'PROMOTION', key: 'promotion', mark: 'OZ', title: '오즈보드게임카페 오즈페스티벌', meta: '2026 · AX', tone: 'light',
        client: '', company: '', period: '2026.10', role: '디자인', scope: ['로고', 'AX 마스코트 · T포즈', '포스터', '카드뉴스', '매장 DID', 'X배너'] },
      { id: 37, cat: 'E-SPORTS', key: 'esports', mark: '동', title: '서울특별시 e스포츠협회장배 동호인대회', meta: '2026', tone: 'light',
        client: '', company: '', period: '2026.09 – 2026.10', role: '디자인', scope: ['KV', 'Logo', '현장 제작물'] },
      { id: 7, cat: 'UI/UX', key: 'uiux', mark: '→', title: '오즈보드게임카페 시스템', meta: '2026', tone: 'accent',
        client: '', company: '', period: '2026.01 – 2026.10', role: '', scope: ['시스템 UI/UX 설계 (런처 · 키오스크 · 모바일 앱)', '매장 이미지 제작', '출력물 제작 · 발주 관리', '프로모션 디자인'] },
      { id: 33, cat: 'E-SPORTS', key: 'esports', mark: 'HS', title: '2026 전국 중고교 이스포츠 대회', meta: '2026', tone: 'light',
        client: '', company: '', period: '2026.03 – 2026.05', role: '디자인', scope: ['KV', '대회 페이지', '카드뉴스'] },
      { id: 16, cat: 'MD', key: 'md', mark: 'H', title: 'HEXIA 신의상 MD 「방과후의 페이지」', meta: '2026', tone: 'accent',
        client: 'SCON', company: '외주', period: '2026.03 – 2026.04', role: '굿즈 디자인', scope: ['기획 로고', '아크릴 스탠드 4종', '학생증 4종', '비밀 메시지 체키카드', '스토어 메인배너'] },
      { id: 38, cat: 'E-SPORTS · BRANDING · MD', key: 'esports', keys: ['branding', 'md'], mark: 'V', title: 'VEC SEONGNAM 팀 디자인', meta: '2024 – 2026', tone: 'dark',
        client: '', company: '', period: '2024.03 – 2026.04', role: '디자인', scope: ['팀 브랜딩','매치데이','굿즈'] },
      { id: 36, cat: 'E-SPORTS', key: 'esports', mark: '소', title: '제43회 서울소년체육대회 서울대표 선발대회', meta: '2026', tone: 'light',
        client: '', company: '', period: '2026.02 – 2026.03', role: '디자인', scope: ['KV', 'Logo', '카드뉴스'] },
      { id: 35, cat: 'E-SPORTS', key: 'esports', mark: '25', title: '2025 서울특별시 전국 e스포츠 체전', meta: '2025', tone: 'light',
        client: '', company: '', period: '2025.09 – 2025.10', role: '디자인', scope: ['KV', 'Logo', '오프라인 제작물'] },
      { id: 32, cat: 'E-SPORTS', key: 'esports', mark: 'EC', title: '2025 이스포츠 동호인 대회', meta: '2025', tone: 'light',
        client: '', company: '', period: '2025.02', role: '디자인', scope: ['KV', '타이틀', '스타일 가이드'] },
      { id: 34, cat: 'E-SPORTS', key: 'esports', mark: '24', title: '2024 서울특별시 청소년 e스포츠 체전', meta: '2024', tone: 'light',
        client: '', company: '', period: '2024.11', role: '디자인', scope: ['대회 페이지', '홍보물', '현장 운영물'] },
      { id: 39, cat: 'E-SPORTS', key: 'esports', mark: 'K', title: 'KOV 디스코드 커뮤니티 디자인', meta: '2024 –', tone: 'dark',
        client: '', company: '', period: '2024.02 – 진행 중', role: '디자인', scope: ['서버 브랜딩','대회','공지'] },
      { id: 26, cat: 'PROMOTION', key: 'promotion', mark: 'S2', title: '옵티멈존 X 몬스터 콤보 시즌 2', meta: '2024', tone: 'light',
        client: '옵티멈존PC카페', company: '피지엠파트너스', period: '2024.01', role: '디자인', scope: ['이벤트 페이지', 'DID', '메뉴 이미지'] },
      { id: 25, cat: 'PROMOTION', key: 'promotion', mark: 'MC', title: '옵티멈존 X 몬스터 콤보', meta: '2024', tone: 'light',
        client: '옵티멈존PC카페', company: '피지엠파트너스', period: '2024.01', role: '디자인', scope: ['이벤트 페이지', 'DID', '메뉴 이미지'] },
      { id: 6, cat: 'E-SPORTS · OAP', key: 'esports', keys: ['oap'], mark: 'VS', title: '카카오 배틀그라운드 클랜 교류전', meta: '2023', tone: 'accent',
        client: '카카오 배틀그라운드', company: '주식회사 배틀리카', period: '2023.04 – 2023.06', role: '리드 디자이너', scope: ['대회 KV', 'Logo', '플랫폼 대회 운영 디자인', 'SNS 홍보 이미지', '방송 송출 OAP'] },
      { id: 24, cat: 'PROMOTION', key: 'promotion', mark: '간', title: '푸드차지 간장계란비빔국수 런칭', meta: '2023', tone: 'light',
        client: '푸드차지', company: '피지엠파트너스', period: '2023.05', role: '디자인', scope: ['인스타그램 스토리', '카드뉴스'] },
      { id: 23, cat: 'PROMOTION', key: 'promotion', mark: '양', title: '푸드차지 양념비빔국수 런칭', meta: '2023', tone: 'light',
        client: '푸드차지', company: '피지엠파트너스', period: '2023.05', role: '디자인', scope: ['인스타그램 스토리', '카드뉴스'] },
      { id: 27, cat: 'PROMOTION', key: 'promotion', mark: 'Q', title: '배틀리카 초성 퀴즈 이벤트', meta: '2023', tone: 'light',
        client: '배틀리카', company: '주식회사 배틀리카', period: '2023.03', role: '디자인', scope: ['SNS 이벤트', '당첨자 발표'] },
      { id: 20, cat: 'PROMOTION', key: 'promotion', mark: 'M', title: '가끔씩은 (많이) 마셔도 괜찮아!', meta: '2022', tone: 'light',
        client: '옵티멈존PC카페', company: '피지엠파트너스', period: '2022.12', role: '디자인', scope: ['이벤트 페이지', 'DID', 'SNS'] },
      { id: 21, cat: 'PROMOTION', key: 'promotion', mark: 'BG', title: '버그를 잡아라', meta: '2022', tone: 'light',
        client: '옵티멈존PC카페', company: '피지엠파트너스', period: '2022.05', role: '디자인', scope: ['이벤트 페이지', 'DID', '런처 배너'] },
      { id: 22, cat: 'PROMOTION', key: 'promotion', mark: 'AN', title: '2022 올나잇 페스티벌', meta: '2022', tone: 'light',
        client: '옵티멈존PC카페', company: '피지엠파트너스', period: '2022.04', role: '디자인', scope: ['이벤트 페이지', 'DID', '런처 배너'] }
    ];
    var rich = {
 "15": {
  "theme": "light",
  "thumb": "images2/93801f0b5036.jpg",
  "hero": "images2/93801f0b5036.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "SCON에서 진행한 ‘이오몽X흑요석 COLLABORATION’ 굿즈 디자인입니다. 한국 전통을 주제로, 붓으로 쓴 듯하지만 깔끔한 기획 로고를 만들고 창살 · 전통 문양을 금박과 홀로그램 박으로 풀어 모든 굿즈가 하나의 세트로 이어지도록 디자인했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "SCON (외주)"
   },
   {
    "k": "PROJECT",
    "v": "이오몽X흑요석 COLLABORATION"
   },
   {
    "k": "DELIVERABLES",
    "v": "기획 로고, 홀로그램 엽서 3종, 금박 책갈피, 금박 아크릴 키링 3종, 병풍용 제목태그, 홀로그램 엽서 봉투, 시리얼 넘버 카드 · 봉투, 스토어 메인배너(PC · 모바일)"
   },
   {
    "k": "FINISHING",
    "v": "금박, 홀로그램 박, 한지 인쇄, 유광 · 무광 코팅"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Goods",
    "sub": "AI 원본 아트워크를 그대로 합성한 제품 목업입니다. 금박 · 홀로그램 박은 질감으로만 표현했습니다.",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images3/f6c4a306136e.jpg",
      "cap": "금박 아크릴 키링 3종",
      "w": 1920,
      "h": 1085
     },
     {
      "src": "images3/c35b8cefe30f.jpg",
      "cap": "금박 책갈피 (앞 · 뒤)",
      "w": 1920,
      "h": 1085
     },
     {
      "src": "images1/398c39dbe662.jpg",
      "cap": "홀로그램 엽서 봉투 · 병풍용 제목태그",
      "w": 1920,
      "h": 1085
     }
    ]
   },
   {
    "num": "02",
    "title": "Logo & Banner",
    "sub": "기획 로고와 스토어용 메인배너입니다.",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images2/8a8f58dc4e92.jpg",
      "cap": "기획 로고",
      "w": 1600,
      "h": 1000
     },
     {
      "src": "images1/2818560756a5.jpg",
      "cap": "스토어용 메인배너 (PC)",
      "w": 1920,
      "h": 400
     }
    ]
   }
  ]
 },
 "16": {
  "theme": "light",
  "thumb": "images3/ba1781ac8db0.jpg",
  "hero": "images3/ba1781ac8db0.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "SCON에서 진행한 HEXIA 크리에이터 4인(루시 · 아즈 · 마무 · 레비얀)의 신의상 굿즈 「방과후의 페이지」 디자인입니다. ‘방과후’를 주제로 팝한 기획 로고와 교표를 만들고, 모든 굿즈에 같은 톤을 이어 갔습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "SCON (외주)"
   },
   {
    "k": "PROJECT",
    "v": "방과후의 페이지 ~헥시아 신의상 굿즈~"
   },
   {
    "k": "DELIVERABLES",
    "v": "기획 로고 · 교표, 아크릴 스탠드 4종, 학생증 4종, 비밀 메시지 체키카드, 스토어 메인배너(PC · 모바일)"
   },
   {
    "k": "FINISHING",
    "v": "학생증 홀로그램 박 · 무광 코팅, 체키카드 매직잉크 가공"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Goods",
    "sub": "AI 원본 아트워크를 그대로 합성한 제품 목업입니다. 체키카드의 매직잉크는 은빛 홀로그램 질감으로 표현했습니다.",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images3/c601c2d41e89.jpg",
      "cap": "비밀 메시지 체키카드",
      "w": 1920,
      "h": 1085
     },
     {
      "src": "images1/07f638385ddd.jpg",
      "cap": "학생증 4종 · 뒷면",
      "w": 1920,
      "h": 1085
     },
     {
      "src": "images3/ec5e3d0cbedd.jpg",
      "cap": "아크릴 스탠드 4종",
      "w": 1920,
      "h": 1085
     }
    ]
   },
   {
    "num": "02",
    "title": "Logo & Banner",
    "sub": "기획 로고 · 교표와 스토어용 메인배너입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/30e691dc32b9.jpg",
      "cap": "기획 로고",
      "w": 1600,
      "h": 1000
     },
     {
      "src": "images3/f01f534fe469.jpg",
      "cap": "교표",
      "w": 1600,
      "h": 1000
     },
     {
      "src": "images2/9d4943f80be7.jpg",
      "cap": "스토어용 메인배너 (PC)",
      "tall": 2,
      "w": 1920,
      "h": 400
     }
    ]
   }
  ]
 },
 "1": {
  "theme": "light",
  "thumb": "images2/898af50da363.jpg",
  "hero": "images2/898af50da363.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "ZETPL은 피지엠파트너스가 운영하는 멤버십 플랫폼입니다. 먹거리 주문부터 쿠폰·포인트·이벤트까지 한곳에서 이용하는 서비스의 BI를 만들고, 멤버십 오픈(2025.07.25)에 맞춰 매장과 앱, 런처, 키오스크, 백오피스까지 같은 톤으로 이어지도록 디자인했습니다.",
  "summary": [
   {
    "k": "PERIOD",
    "v": "2025.01 – 2026.10"
   },
   {
    "k": "DELIVERABLES",
    "v": "로고(심벌 · 워드마크), 멤버십 오픈 홍보 DID 4종, 앱 스토어 등록 이미지, 사용자 런처 · 키오스크 기획 · 디자인, 백오피스 UI/UX 설계"
   },
   {
    "k": "SLOGAN",
    "v": "Pick. Click. Play! · ZETPL이니까 가능하지!"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Main Visual",
    "sub": "매장 DID에 적용한 멤버십 오픈 홍보 이미지(목업)입니다.",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images1/400a1c2df803.jpg",
      "cap": "대표 이미지",
      "w": 1920,
      "h": 1085
     }
    ]
   },
   {
    "num": "02",
    "title": "Brand Story",
    "sub": "키 비주얼",
    "type": "cards",
    "cards": [
     {
      "label": "KEY VISUAL",
      "title": "Pick. Click. Play!",
      "text": "ZETPL은 PC방 먹거리 주문과 쿠폰·포인트·이벤트를 하나로 묶은 멤버십 플랫폼입니다. 커서와 클릭 아이콘을 활용한 타이포 키 비주얼로 멤버십 오픈(2025.07.25)을 알렸습니다.",
      "img": "images2/a75c97735d3c.jpg"
     }
    ],
    "cols": 1
   },
   {
    "num": "03",
    "title": "Color",
    "sub": "로고 파일(SVG)에 지정된 브랜드 컬러입니다.",
    "type": "palette",
    "colors": [
     {
      "name": "ZETPL PURPLE",
      "hex": "#7C27F2",
      "note": "로고 · 메인 컬러",
      "bg": "#7C27F2",
      "fg": "#FFFFFF"
     },
     {
      "name": "WHITE",
      "hex": "#FFFFFF",
      "note": "반전 로고",
      "bg": "#FFFFFF",
      "fg": "#111111",
      "border": 1
     },
     {
      "name": "BLACK",
      "hex": "#000000",
      "note": "DID 배경 그라데이션",
      "bg": "#000000",
      "fg": "#FFFFFF"
     }
    ]
   },
   {
    "num": "04",
    "title": "Promotion DID",
    "sub": "멤버십 오픈 홍보용 DID 4종입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images2/a75c97735d3c.jpg",
      "cap": "홍보 DID · 슬로건",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/3c12f80117cc.jpg",
      "cap": "홍보 DID · ZETPL",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/9ede92a9be33.jpg",
      "cap": "홍보 DID · 이벤트",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/adcf8efbcb73.jpg",
      "cap": "홍보 DID · 먹거리",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "05",
    "title": "Web · App",
    "sub": "",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/4c714151c319.jpg",
      "cap": "웹 · 메인",
      "w": 1920,
      "h": 4284
     },
     {
      "src": "images2/7ca8a619bc6e.jpg",
      "cap": "앱 · 메인",
      "w": 1125,
      "h": 6930
     }
    ]
   },
   {
    "num": "06",
    "title": "Launcher",
    "sub": "",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/bcc8b1f46f50.jpg",
      "cap": "PC방 대기화면",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images3/ea026d9c6407.jpg",
      "cap": "먹거리 주문 · 상품 목록",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images3/ca9c919f6044.jpg",
      "cap": "사용자 런처 · 비회원",
      "w": 400,
      "h": 850
     },
     {
      "src": "images3/c398c6254770.jpg",
      "cap": "사용자 런처 · 회원",
      "w": 400,
      "h": 862
     }
    ]
   },
   {
    "num": "07",
    "title": "Kiosk",
    "sub": "",
    "type": "grid",
    "cols": 4,
    "images": [
     {
      "src": "images3/bf1e5d2c216e.jpg",
      "cap": "인트로",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images2/5c679c516fbb.jpg",
      "cap": "결제 방식 선택",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/2fa1f9651a72.jpg",
      "cap": "비회원 요금제",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/08b43ab4ee57.jpg",
      "cap": "좌석 보기",
      "w": 1080,
      "h": 1920
     }
    ]
   }
  ]
 },
 "5": {
  "theme": "light",
  "thumb": "images2/76e4ae239a27.jpg",
  "hero": "images2/76e4ae239a27.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "배틀리카는 아마추어부터 프로까지 많은 사람이 함께 즐기는 e스포츠 플랫폼입니다. ‘보다 가까운 e스포츠 플랫폼’이라는 슬로건을 바탕으로 브랜드 아이덴티티를 다시 정리하고, BI 가이드북(2023 V1.0)으로 체계화했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "배틀리카"
   },
   {
    "k": "PERIOD",
    "v": "2022.04 – 2022.08"
   },
   {
    "k": "DELIVERABLES",
    "v": "콤비네이션 마크 · 심벌 · 워드마크 · 반응형 로고, 그리드 · 공간 규정, 컬러 · 서체 시스템, 명함 · 대봉투, BI 가이드북"
   },
   {
    "k": "SLOGAN",
    "v": "보다 가까운 e스포츠 플랫폼, 배틀리카"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Brand Guide",
    "sub": "",
    "type": "grid",
    "cols": 1,
    "noCap": true,
    "images": [
     {
      "src": "images3/f1e08c05955c.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images3/da0e13482b3b.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images1/1c448d409426.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images2/97254456d459.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images3/cd476340773d.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "",
    "type": "grid",
    "cols": 1,
    "noCap": true,
    "images": [
     {
      "src": "images1/399c69abba65.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images3/c43e7fd2139e.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     },
     {
      "src": "images1/38acb19ea5b0.jpg",
      "cap": "",
      "w": 1920,
      "h": 1358
     }
    ]
   },
   {
    "num": "03",
    "title": "Color & Type",
    "sub": "BI 가이드북에 정의된 컬러와 지정 서체입니다.",
    "type": "palette",
    "colors": [
     {
      "name": "BATTLE RED",
      "hex": "#CB2C1F",
      "note": "C19 M95 Y97 K0 · R203 G44 B31",
      "bg": "#CB2C1F",
      "fg": "#FFFFFF"
     },
     {
      "name": "BATTLE BLACK",
      "hex": "#000000",
      "note": "C93 M88 Y89 K80 · R0 G0 B0",
      "bg": "#000000",
      "fg": "#FFFFFF"
     },
     {
      "name": "WHITE",
      "hex": "#FFFFFF",
      "note": "권장 배경",
      "bg": "#FFFFFF",
      "fg": "#111111",
      "border": 1
     }
    ],
    "fonts": [
     {
      "role": "PRIMARY",
      "name": "Sandoll 격동고딕2",
      "note": "Hv · Bd · Rg"
     },
     {
      "role": "SECONDARY",
      "name": "Pretendard",
      "note": "ExtraBold · Bold · SemiBold 외"
     }
    ]
   }
  ]
 },
 "7": {
  "theme": "light",
  "thumb": "images2/701c51fcaee0.jpg",
  "hero": "images2/701c51fcaee0.jpg",
  "heroAlt": "프로젝트 로고",
  "summary": [
   {
    "k": "PLATFORM",
    "v": "룸 런처 · 키오스크(세로형) · 모바일 앱"
   }
  ],
  "overview": "오즈보드게임카페의 매장 운영 시스템 UI/UX 디자인입니다. 룸에서 쓰는 런처, 입장 · 퇴장을 처리하는 키오스크, 매장 정보와 게임 · 예약을 담은 모바일 앱까지 컴포넌트를 기반으로 하나의 그린 톤으로 이어지도록 설계했습니다.",
  "blocks": [
   {
    "num": "01",
    "title": "Launcher",
    "sub": "",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/20b446ad42e3.jpg",
      "cap": "런처 · 홈",
      "w": 1920,
      "h": 1441
     },
     {
      "src": "images2/9f01bf00f758.jpg",
      "cap": "런처 · 주문 내역",
      "w": 1920,
      "h": 2173
     }
    ]
   },
   {
    "num": "02",
    "title": "Kiosk",
    "sub": "",
    "type": "grid",
    "cols": 4,
    "images": [
     {
      "src": "images2/67cf3a3d4341.jpg",
      "cap": "키오스크 · 메인",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images2/9b9f3591bb8e.jpg",
      "cap": "키오스크 · 입장",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/162cf130accc.jpg",
      "cap": "키오스크 · 퇴장",
      "w": 1080,
      "h": 1920
     }
    ]
   },
   {
    "num": "03",
    "title": "App",
    "sub": "",
    "type": "grid",
    "cols": 4,
    "images": [
     {
      "src": "images2/997fd64d65a9.jpg",
      "cap": "앱 · 메인",
      "w": 1188,
      "h": 5469
     },
     {
      "src": "images1/3302e3122fc8.jpg",
      "cap": "앱 · 매장",
      "w": 384,
      "h": 656
     },
     {
      "src": "images1/4e7cfae3f386.jpg",
      "cap": "앱 · 게임 검색",
      "w": 768,
      "h": 2930
     },
     {
      "src": "images1/032085119a7b.jpg",
      "cap": "앱 · 게임 상세",
      "w": 360,
      "h": 828
     },
     {
      "src": "images3/b67dcb8603ba.jpg",
      "cap": "앱 · 마이페이지",
      "w": 384,
      "h": 773
     },
     {
      "src": "images3/ff7fa09c6613.jpg",
      "cap": "앱 · 예약 내역",
      "w": 720,
      "h": 1686
     },
     {
      "src": "images1/169407ff5edf.jpg",
      "cap": "앱 · 쿠폰",
      "w": 720,
      "h": 2064
     }
    ]
   }
  ]
 },
 "2": {
  "theme": "light",
  "thumb": "images1/0b64eba3a4f8.jpg",
  "hero": "images1/0b64eba3a4f8.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "카카오게임즈배 2024 이리 서바이벌 시즌 1의 대회 디자인과 방송 OAP입니다. 대회 KV와 로고를 중심으로 온라인과 현장의 모든 접점을 같은 톤으로 맞추고, 결선 생중계에서는 KV의 네이비 · 블루 그래피티 톤을 방송 화면 전체로 확장해 생중계 흐름에 맞춘 OAP 패키지를 구성했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "카카오게임즈"
   },
   {
    "k": "EVENT",
    "v": "카카오게임즈배 2024 이리 서바이벌 시즌 1 · 이터널 리턴"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV, 로고, 대회 정보 · 메인 비주얼, 카드뉴스, PC방 DID, 인스타그램 스토리, 상금 폼보드, 방송 OAP"
   },
   {
    "k": "BROADCAST",
    "v": "대기 화면, 스탠딩 · 리더보드, 대회 개요, 라인업, 해설 소개, 인터뷰, 픽 화면(R1–R4), 인게임(R1–R4), 아웃트로"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": "kv",
    "images": [
     {
      "src": "images3/d6c07826a7f3.jpg",
      "cap": "KV",
      "w": 1333,
      "h": 2000
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/e78a567d7ff4.jpg",
      "cap": "대회 정보",
      "w": 627,
      "h": 2600
     },
     {
      "src": "images3/db5a26c5093f.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images1/4e2d0597b562.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/5d1ef596b7dd.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/5f5f6e0a6bd7.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/f6829686f82c.jpg",
      "cap": "인스타그램 스토리",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images2/6602e1c60577.jpg",
      "cap": "",
      "w": 1600,
      "h": 1123
     }
    ]
   },
   {
    "num": "03",
    "title": "Broadcast OAP",
    "sub": "결선 생중계에 쓰인 방송 영상과 송출 화면입니다.",
    "type": "grid",
    "cols": 1,
    "images": [],
    "video": "https://www.youtube.com/embed/4XtxJlZ9M3g",
    "poster": "images3/de3c4d5fd72e.jpg"
   },
   {
    "num": "04",
    "title": "Screens",
    "sub": "생중계 흐름에 맞춰 구성한 화면들입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/de3c4d5fd72e.jpg",
      "cap": "스탠딩 · 대기",
      "w": 1920,
      "h": 1078
     },
     {
      "src": "images2/55a8fb9c5165.jpg",
      "cap": "대회 개요",
      "w": 1920,
      "h": 1078
     },
     {
      "src": "images1/2f166c6c6e21.jpg",
      "cap": "라인업",
      "w": 1920,
      "h": 1072
     },
     {
      "src": "images2/72fac23bee95.jpg",
      "cap": "해설 소개",
      "w": 1920,
      "h": 1072
     },
     {
      "src": "images1/193675f03691.jpg",
      "cap": "픽 화면",
      "w": 1920,
      "h": 1079
     },
     {
      "src": "images2/ab7d9fe2c08a.jpg",
      "cap": "인게임 오버레이",
      "w": 1920,
      "h": 1071
     }
    ]
   },
   {
    "num": "05",
    "title": "Palette",
    "sub": "에셋 스타일 가이드에 명시된 컬러와 서체, 화면에서 추출한 배경색입니다.",
    "type": "palette",
    "colors": [
     {
      "name": "NAVY",
      "hex": "#09153A",
      "note": "배경 (화면에서 추출)",
      "bg": "#09153A",
      "fg": "#FFFFFF",
      "border": 1
     },
     {
      "name": "BLUE",
      "hex": "#3258BF",
      "note": "팀 이름 강조",
      "bg": "#3258BF",
      "fg": "#FFFFFF"
     },
     {
      "name": "YELLOW",
      "hex": "#F2CA31",
      "note": "팀 이름 강조",
      "bg": "#F2CA31",
      "fg": "#111111"
     },
     {
      "name": "WHITE",
      "hex": "#FFFFFF",
      "note": "기본 텍스트",
      "bg": "#FFFFFF",
      "fg": "#111111"
     }
    ],
    "fonts": [
     {
      "role": "DISPLAY",
      "name": "SB 어그로",
      "note": "Bold · Medium"
     }
    ]
   }
  ]
 },
 "31": {
  "theme": "light",
  "thumb": "images1/44eeded0317f.jpg",
  "hero": "images1/44eeded0317f.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "카카오게임즈배 2024 이리 서바이벌 시즌 2의 대회 디자인과 방송 OAP입니다. 시즌 2용 KV와 로고를 새로 만들고, 이를 대회 운영과 결선 생중계 화면까지 이어 갔습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "카카오게임즈배 2024 이리 서바이벌 시즌 2 · 이터널 리턴"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV, 로고, 대회 정보 · 메인 비주얼, PC방 DID, 안내용 A4 · DID, 상금 폼보드, 방송 OAP"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": "kv",
    "images": [
     {
      "src": "images2/674b5f90d3e4.jpg",
      "cap": "KV",
      "w": 1333,
      "h": 2000
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/305913b322a7.jpg",
      "cap": "대회 정보",
      "w": 706,
      "h": 2600
     },
     {
      "src": "images1/2b2f9ab76f08.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/5d7731aaf9da.jpg",
      "cap": "안내용 A4",
      "w": 1600,
      "h": 1131
     },
     {
      "src": "images2/7f5ffd156055.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/c09090e7e05d.jpg",
      "cap": "",
      "w": 1600,
      "h": 1123
     }
    ]
   },
   {
    "num": "03",
    "title": "Broadcast OAP",
    "sub": "결선 생중계 방송 영상입니다.",
    "type": "grid",
    "cols": 1,
    "images": [],
    "video": "https://www.youtube.com/embed/s6zrho-eCn0",
    "poster": "images1/32f01fa39ff1.jpg"
   },
   {
    "num": "04",
    "title": "Screens",
    "sub": "",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/32f01fa39ff1.jpg",
      "cap": "스탠딩 · 대기",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images3/f0c0ef698157.jpg",
      "cap": "대회 개요",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images2/513dea2eae72.jpg",
      "cap": "라인업",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images3/f901b89f438e.jpg",
      "cap": "리더보드",
      "w": 1920,
      "h": 1080
     }
    ]
   }
  ]
 },
 "6": {
  "theme": "light",
  "thumb": "images3/fe79a5c559af.jpg",
  "hero": "images3/fe79a5c559af.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "카카오 배틀그라운드 클랜 교류전의 대회 디자인과 방송 OAP입니다. 대회 로고와 메인 비주얼을 중심으로 대회 운영 디자인을 만들고, 결선(FINALS) 생중계에서는 블랙 · 차콜 바탕에 오렌지 포인트를 쓰는 대회 톤으로 방송 화면을 구성했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "카카오 배틀그라운드"
   },
   {
    "k": "EVENT",
    "v": "카카오 배틀그라운드 클랜 교류전"
   },
   {
    "k": "DELIVERABLES",
    "v": "로고, 대회 정보 · 메인 비주얼, 카드뉴스, 팝업, 안내용 A4, 방송 OAP"
   },
   {
    "k": "BROADCAST",
    "v": "매치 대기 · 시작, 참가 팀, 리더보드, 매치 리더보드, 대회 개요, 라인업, 맵 리딩, 해설 소개 · 테이블, 인터뷰, 시청자 이벤트, 아웃트로"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/cf1bdd4c8b90.jpg",
      "cap": "대회 정보",
      "w": 492,
      "h": 2600
     },
     {
      "src": "images3/c45deb8f6df9.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images3/b4380722e070.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images1/143e997a9e41.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images3/b4be7c0bc8e5.jpg",
      "cap": "팝업",
      "w": 500,
      "h": 500
     },
     {
      "src": "images3/fe5e7b8dedeb.jpg",
      "cap": "A4 포스터",
      "w": 1600,
      "h": 1131
     }
    ]
   },
   {
    "num": "02",
    "title": "Broadcast OAP",
    "sub": "결선 생중계에 쓰인 방송 영상과 송출 화면입니다.",
    "type": "grid",
    "cols": 1,
    "images": [],
    "video": "https://www.youtube.com/embed/VsU26NO-lMA",
    "poster": "images3/b2afe71cf1e8.jpg"
   },
   {
    "num": "03",
    "title": "Screens",
    "sub": "생중계 흐름에 맞춰 구성한 화면들입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/b2afe71cf1e8.jpg",
      "cap": "대회 개요",
      "w": 1595,
      "h": 898
     },
     {
      "src": "images2/4fc438bd79bf.jpg",
      "cap": "맵 풀 · 룰 · 상금",
      "w": 1594,
      "h": 898
     },
     {
      "src": "images2/9821c1365e4f.jpg",
      "cap": "라인업",
      "w": 1594,
      "h": 898
     },
     {
      "src": "images1/344002b81e2e.jpg",
      "cap": "맵 리딩",
      "w": 1594,
      "h": 897
     },
     {
      "src": "images2/6444da56d3ee.jpg",
      "cap": "매치 리더보드",
      "w": 1594,
      "h": 897
     },
     {
      "src": "images1/4345fb1fb910.jpg",
      "cap": "해설 소개",
      "w": 1595,
      "h": 898
     },
     {
      "src": "images3/cd2d6a5bc630.jpg",
      "cap": "시청자 이벤트",
      "w": 1594,
      "h": 898
     }
    ]
   },
   {
    "num": "04",
    "title": "Palette",
    "sub": "에셋 가이드에 명시된 컬러와 서체, 화면에서 추출한 배경색입니다.",
    "type": "palette",
    "colors": [
     {
      "name": "CHARCOAL",
      "hex": "#181818",
      "note": "배경 (화면에서 추출)",
      "bg": "#181818",
      "fg": "#FFFFFF",
      "border": 1
     },
     {
      "name": "ORANGE",
      "hex": "#FFA200",
      "note": "매치 진행 · 포인트",
      "bg": "#FFA200",
      "fg": "#111111"
     },
     {
      "name": "GRAY",
      "hex": "#555555",
      "note": "매치 대기",
      "bg": "#555555",
      "fg": "#FFFFFF"
     },
     {
      "name": "WHITE",
      "hex": "#FFFFFF",
      "note": "기본 텍스트",
      "bg": "#FFFFFF",
      "fg": "#111111"
     }
    ],
    "fonts": [
     {
      "role": "DISPLAY",
      "name": "더잠실 6 ExtraBold",
      "note": "매치 표시 · 팀 이름"
     }
    ]
   }
  ]
 },
 "30": {
  "theme": "dark",
  "dark": "#111111",
  "thumb": "images2/82390cec1c3a.jpg",
  "hero": "images2/82390cec1c3a.jpg",
  "heroAlt": "WESL 로고",
  "overview": "WESL(우리끼리 e스포츠 리그)은 누구나 e스포츠를 즐기고 직접 참여할 수 있는 문화를 만들어 온 배틀리카의 아마추어 e스포츠 대회입니다. 변화한 e스포츠 환경과 새로운 게이머 문화를 반영해 WESL의 가치와 정체성을 현대적인 브랜드로 재해석하고, 브랜드 가이드(2026 V1.0)로 정리했습니다.",
  "summary": [
   {
    "k": "PROJECT",
    "v": "WESL 브랜드 리뉴얼"
   },
   {
    "k": "DELIVERABLES",
    "v": "로고, 심벌 의미 체계, 영문 · 국문 서체, 컬러 시스템, 굿즈 · 현장물 적용, 브랜드 가이드"
   },
   {
    "k": "SLOGAN",
    "v": "Our Game. Our League. Our Way."
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Brand Guide",
    "sub": "브랜드 가이드 2026 V1.0의 주요 페이지입니다.",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images1/35e9749a722b.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/7d095cf66a1b.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/29ad56cb00af.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/0aec13ad3ef9.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     }
    ],
    "noCap": true
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "",
    "type": "grid",
    "cols": 1,
    "noCap": true,
    "images": [
     {
      "src": "images2/9c4ea9912537.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/970bab778470.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/8ba4d6b34c46.jpg",
      "cap": "브랜드 가이드",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "03",
    "title": "Color",
    "sub": "브랜드 가이드에 정의된 컬러입니다.",
    "type": "palette",
    "colors": [
     {
      "name": "EDGE BLACK",
      "hex": "#111111",
      "note": "메인 블랙",
      "bg": "#111111",
      "fg": "#FFFFFF",
      "border": 1
     },
     {
      "name": "RUSH BLACK",
      "hex": "#242424",
      "note": "서브 블랙",
      "bg": "#242424",
      "fg": "#FFFFFF"
     },
     {
      "name": "BLAZE ORANGE",
      "hex": "#FF6010",
      "note": "포인트",
      "bg": "#FF6010",
      "fg": "#111111"
     },
     {
      "name": "SWIFT GRAY",
      "hex": "#E5E5E5",
      "note": "서브",
      "bg": "#E5E5E5",
      "fg": "#111111"
     },
     {
      "name": "FEARLESS WHITE",
      "hex": "#FFFFFF",
      "note": "화이트",
      "bg": "#FFFFFF",
      "fg": "#111111"
     }
    ],
    "fonts": [
     {
      "role": "ENGLISH",
      "name": "Gear Wide",
      "note": "타이틀 전용"
     },
     {
      "role": "KOREAN",
      "name": "SUIT",
      "note": "타이틀 · 본문"
     }
    ]
   }
  ]
 },
 "32": {
  "theme": "light",
  "thumb": "images1/071f989d665e.jpg",
  "hero": "images1/071f989d665e.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "2025 이스포츠 동호인 대회의 대회 디자인입니다. KV와 대회 타이틀을 만들고, 대회 운영에서 같은 톤을 유지할 수 있도록 서체 · 컬러 등을 스타일 가이드로 정리했습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "2025 이스포츠 동호인 대회"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV 2종, 대회 타이틀, 스타일 가이드"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images2/a912f0cfbdef.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/8c073f272845.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images2/9ede3cc10c4f.jpg",
      "cap": "스타일 가이드",
      "w": 1024,
      "h": 1600
     }
    ]
   }
  ]
 },
 "33": {
  "theme": "light",
  "thumb": "images1/104ba7afb35d.jpg",
  "hero": "images1/104ba7afb35d.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "2026 전국 중고교 이스포츠 대회(오픈서킷)의 대회 디자인입니다. KV 4종을 제안하고, 리그 오브 레전드 · 발로란트 · 배틀그라운드 세 종목에 같은 대회 톤을 적용했습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "2026 전국 중고교 이스포츠 대회 · 오픈서킷"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV 4종, 대진표, 대회 정보, 메인 비주얼, 영상 썸네일, 카드뉴스"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/2567f36cd9ca.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/b50cdcc6e085.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/9cacc75ff769.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/f6ed83de90d2.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/d681aaaf7ba5.jpg",
      "cap": "대진표",
      "w": 1225,
      "h": 2600
     },
     {
      "src": "images2/9dcccb15a24b.jpg",
      "cap": "",
      "w": 900,
      "h": 1851
     },
     {
      "src": "images3/d764f6c68852.jpg",
      "cap": "",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/830169b92903.jpg",
      "cap": "",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/7263b5dbe6a7.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images1/45b9a3b1aba2.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images2/6f65722dfec1.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     }
    ]
   }
  ]
 },
 "34": {
  "theme": "light",
  "thumb": "images3/efc372b2d1fb.jpg",
  "hero": "images3/efc372b2d1fb.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "2024 서울특별시 청소년 e스포츠 체전의 대회 디자인입니다. FC 온라인 · 리그 오브 레전드 · 발로란트 세 종목의 온라인 운영부터 현장 운영까지 같은 톤으로 맞췄습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "2024 서울특별시 청소년 e스포츠 체전 · FC 온라인 · 리그 오브 레전드 · 발로란트"
   },
   {
    "k": "DELIVERABLES",
    "v": "대회 정보, DID, 결선 DID, 카드뉴스, A3 포스터, 상장, 명찰, 방송 스타트 화면, 포토월, X배너, 폼보드"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/0823bcaddad5.jpg",
      "cap": "대회 정보",
      "w": 465,
      "h": 2600
     },
     {
      "src": "images1/25c3cf13cc02.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/c6bf75ed5e97.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/283e77041ef4.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/8ebe3cff7828.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/6fb14a0ac9e8.jpg",
      "cap": "A3 포스터",
      "w": 1600,
      "h": 2262
     },
     {
      "src": "images2/96294cc2bc83.jpg",
      "cap": "",
      "w": 1600,
      "h": 2263
     },
     {
      "src": "images1/47dc67d6af6f.jpg",
      "cap": "",
      "w": 1122,
      "h": 1417
     },
     {
      "src": "images3/cd9730ab94df.jpg",
      "cap": "방송 스타트 화면",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/8c91e705a0cc.jpg",
      "cap": "포토월",
      "w": 1600,
      "h": 1339
     }
    ]
   }
  ]
 },
 "35": {
  "theme": "light",
  "thumb": "images2/645e92ddb56c.jpg",
  "hero": "images2/645e92ddb56c.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "2025 서울특별시 전국 e스포츠 체전의 대회 디자인입니다. KV와 로고를 바탕으로 온라인 홍보부터 오프라인 현장까지 같은 톤으로 이어 갔습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "2025 서울특별시 전국 e스포츠 체전 (Seoul National Esports Festival)"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV 2종, 로고, 대회 정보, 대회 개요, 카드뉴스, A4 포스터, PC방 DID · 팝업, 포토존, 현수막, X배너, 폼보드"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images2/5807f1a2ba09.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images2/8e838cc5ca4c.jpg",
      "cap": "대회 정보",
      "w": 684,
      "h": 2600
     },
     {
      "src": "images1/39cf3d491b17.jpg",
      "cap": "대회 개요",
      "w": 850,
      "h": 2539
     },
     {
      "src": "images1/1f052f9cca8a.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images2/9a88c36cf9e7.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images3/f99fff728e24.jpg",
      "cap": "A4 포스터",
      "w": 1600,
      "h": 2263
     },
     {
      "src": "images3/be4e4391d7b1.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/f78433e3fac3.jpg",
      "cap": "",
      "w": 1600,
      "h": 1332
     },
     {
      "src": "images2/589506600a3c.jpg",
      "cap": "",
      "w": 1600,
      "h": 536
     },
     {
      "src": "images3/b7e778a66f11.jpg",
      "cap": "",
      "w": 870,
      "h": 2600
     },
     {
      "src": "images2/52f4b44cd53a.jpg",
      "cap": "상금 폼보드",
      "w": 1600,
      "h": 1090
     }
    ]
   }
  ]
 },
 "36": {
  "theme": "light",
  "thumb": "images2/9365a2e9f197.jpg",
  "hero": "images2/9365a2e9f197.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "제43회 서울소년체육대회 겸 제55회 전국소년체육대회 서울대표 선발대회(e스포츠)의 대회 디자인입니다. KV와 로고를 만들고 대회 운영 전반에 적용했습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "제43회 서울소년체육대회 겸 제55회 전국소년체육대회 서울대표 선발대회"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV, 로고, 대회 정보, 메인 비주얼, 카드뉴스, 현수막"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/1ab95524a3c1.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/e05e587cc3d3.jpg",
      "cap": "대회 정보",
      "w": 674,
      "h": 2600
     },
     {
      "src": "images1/46a68e5ff9df.jpg",
      "cap": "카드뉴스",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images1/1c08ae82722a.jpg",
      "cap": "카드뉴스",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images1/0f07c5308ded.jpg",
      "cap": "카드뉴스",
      "w": 1080,
      "h": 1350
     }
    ]
   }
  ]
 },
 "37": {
  "theme": "light",
  "thumb": "images2/a830d04a5503.jpg",
  "hero": "images2/a830d04a5503.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "2026 서울특별시 e스포츠협회장배 동호인대회의 대회 디자인입니다. KV와 로고를 바탕으로 온라인 대회 운영부터 현장까지 같은 톤으로 이어 갔습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "2026 서울특별시 e스포츠협회장배 동호인대회"
   },
   {
    "k": "DELIVERABLES",
    "v": "KV, 로고, 대회 · 스폰서 KIT, 카드뉴스, 상금 폼보드, 현수막, AD 카드, X배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "대회 KV입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/c7027e8df939.jpg",
      "cap": "KV",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Applications",
    "sub": "대회 페이지 · 홍보물 · 인쇄물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images2/63756767c4f7.jpg",
      "cap": "대회 정보",
      "w": 676,
      "h": 2600
     },
     {
      "src": "images1/0c5dc3b0f001.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images1/3b8cd722d6e6.jpg",
      "cap": "",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images1/09c2f166f4c0.jpg",
      "cap": "",
      "w": 1600,
      "h": 1142
     },
     {
      "src": "images2/7a186166de28.jpg",
      "cap": "현수막",
      "w": 1600,
      "h": 281
     },
     {
      "src": "images2/8e4843362d87.jpg",
      "cap": "AD 카드",
      "w": 1299,
      "h": 1701
     },
     {
      "src": "images2/83c0b6af80c2.jpg",
      "cap": "X배너",
      "w": 866,
      "h": 2600
     }
    ]
   }
  ]
 },
 "20": {
  "theme": "light",
  "thumb": "images1/0171c0b9f99c.jpg",
  "hero": "images1/0171c0b9f99c.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "옵티멈존PC카페에서 진행한 몬스터 에너지 3+1 이벤트(12.23~12.25) 홍보 디자인입니다. ‘가끔씩은 많이 마셔도 괜찮아!’라는 문구를 손글씨 느낌의 타이틀로 만들고, 연말 분위기의 배경으로 이벤트의 톤을 잡았습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "옵티멈존PC카페"
   },
   {
    "k": "EVENT",
    "v": "가끔씩은 (많이) 마셔도 괜찮아! · 몬스터 에너지 3+1 이벤트"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 페이지, DID, 카드뉴스, 인스타그램 스토리, 썸네일, 상품 썸네일 · 상세 이미지"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/08e40af51ebd.jpg",
      "cap": "이벤트 페이지",
      "w": 462,
      "h": 2600
     },
     {
      "src": "images3/c2c501f5949d.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/d63471aea86a.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images3/b1072d2f1f75.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/a9ef7b58a7ad.jpg",
      "cap": "인스타그램 스토리",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/3e1409b90b69.jpg",
      "cap": "썸네일",
      "w": 600,
      "h": 453
     },
     {
      "src": "images2/7b1e2cd723b1.jpg",
      "cap": "상품 썸네일",
      "w": 640,
      "h": 640
     },
     {
      "src": "images2/6a4b9f4fa29d.jpg",
      "cap": "상품 상세 이미지",
      "w": 1163,
      "h": 636
     }
    ]
   }
  ]
 },
 "21": {
  "theme": "light",
  "thumb": "images3/c6d4de523e67.jpg",
  "hero": "images3/c6d4de523e67.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "오즈아레나 베타서비스 기간에 진행한 버그 제보 이벤트 「버그를 잡아라」의 홍보 디자인입니다. 글리치 효과의 타이틀과 픽셀 캐릭터로 ‘버그’라는 주제를 표현했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "옵티멈존PC카페 · 오즈아레나"
   },
   {
    "k": "EVENT",
    "v": "오즈아레나 베타서비스 버그 제보 이벤트 「버그를 잡아라」"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 페이지, DID, 썸네일, 런처 배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/0cd36dd87bb6.jpg",
      "cap": "이벤트 페이지",
      "w": 715,
      "h": 2600
     },
     {
      "src": "images1/39183fe57e74.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/783b09cbcbc6.jpg",
      "cap": "썸네일",
      "w": 600,
      "h": 453
     },
     {
      "src": "images3/fac1d1ae58fd.jpg",
      "cap": "썸네일",
      "w": 1600,
      "h": 842
     },
     {
      "src": "images1/31e0a230529d.jpg",
      "cap": "런처 배너",
      "w": 590,
      "h": 318
     }
    ]
   }
  ]
 },
 "22": {
  "theme": "light",
  "thumb": "images2/9d5691dbe0db.jpg",
  "hero": "images2/9d5691dbe0db.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "‘오즈가 고객분들을 위해 준비했습니다!’ 2022 올나잇 페스티벌의 홍보 디자인입니다. 전구 간판 느낌의 타이틀과 밤 도시 배경으로 밤새 즐기는 페스티벌 분위기를 표현했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "옵티멈존PC카페 · 오즈아레나"
   },
   {
    "k": "EVENT",
    "v": "2022 올나잇 페스티벌"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 페이지, DID, 썸네일, 런처 배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/ebe429489a01.jpg",
      "cap": "이벤트 페이지",
      "w": 582,
      "h": 2600
     },
     {
      "src": "images1/171179892b52.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/9e542e86cf6e.jpg",
      "cap": "썸네일",
      "w": 600,
      "h": 453
     },
     {
      "src": "images3/e573b66027e4.jpg",
      "cap": "썸네일",
      "w": 1600,
      "h": 842
     },
     {
      "src": "images3/d860a22b9f1c.jpg",
      "cap": "런처 배너",
      "w": 590,
      "h": 318
     }
    ]
   }
  ]
 },
 "23": {
  "theme": "light",
  "thumb": "images2/a95edbbe77b8.jpg",
  "hero": "images2/a95edbbe77b8.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "푸드차지 신메뉴 양념비빔국수의 런칭 홍보물입니다. ‘매콤새콤 입맛 돋는’ 맛을 불꽃 · 고추 아이콘과 붉은 타이틀로 표현하고, 사이드 메뉴(돈까스 · 직화고기) 조합까지 소개했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "푸드차지"
   },
   {
    "k": "EVENT",
    "v": "양념비빔국수 런칭"
   },
   {
    "k": "DELIVERABLES",
    "v": "인스타그램 스토리, 카드뉴스"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/d04ca864c5e3.jpg",
      "cap": "인스타그램 스토리",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images2/5390f6470ade.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images1/26e06dc72e30.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     }
    ]
   }
  ]
 },
 "24": {
  "theme": "light",
  "thumb": "images1/2dff8f0073e4.jpg",
  "hero": "images1/2dff8f0073e4.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "푸드차지 여름 신메뉴 간장계란비빔국수의 런칭 홍보물입니다. ‘아는 맛이라 더 맛있다!’는 문구를 노렌(가게 천막) 모양의 타이틀에 담고, 메뉴 구성과 사이드 조합을 소개했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "푸드차지"
   },
   {
    "k": "EVENT",
    "v": "간장계란비빔국수 런칭"
   },
   {
    "k": "DELIVERABLES",
    "v": "인스타그램 스토리, 카드뉴스"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images3/be976938c330.jpg",
      "cap": "인스타그램 스토리",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/12fcbd5a48a3.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/7c1d2c30b300.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/787a27f086ca.jpg",
      "cap": "카드뉴스",
      "w": 1100,
      "h": 1100
     }
    ]
   }
  ]
 },
 "25": {
  "theme": "light",
  "thumb": "images2/84a4fa74cf5e.jpg",
  "hero": "images2/84a4fa74cf5e.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "‘몬스터 에너지와 함께하는’ 옵티멈존 X 몬스터 콤보 메뉴 프로모션 디자인입니다. 몬스터 에너지 캔과 단상을 결합한 타이틀로 콤보 메뉴의 존재감을 살렸습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "옵티멈존PC카페 · 푸드차지"
   },
   {
    "k": "EVENT",
    "v": "옵티멈존 X 몬스터 콤보 (1차)"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 페이지, 메인 비주얼, PC방 DID, 썸네일, 메뉴 이미지(몬라면 · 몬짬뽕 · 몬치킨 · 다주콤보), 인스타그램 스토리, 카테고리 배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/0df3c6ba7a10.jpg",
      "cap": "이벤트 페이지",
      "w": 834,
      "h": 2600
     },
     {
      "src": "images3/e3e7fd6d6398.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/935ae57302cb.jpg",
      "cap": "썸네일",
      "w": 600,
      "h": 453
     },
     {
      "src": "images2/623c66835504.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images2/6ec7573039a7.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images1/4133789d2f4e.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images1/2590cc61238c.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images3/fcbe4973df81.jpg",
      "cap": "인스타그램 스토리",
      "w": 1080,
      "h": 1920
     },
     {
      "src": "images1/0ce6763dcff5.jpg",
      "cap": "카테고리 배너",
      "w": 800,
      "h": 800
     }
    ]
   }
  ]
 },
 "26": {
  "theme": "light",
  "thumb": "images3/f03bf65b4798.jpg",
  "hero": "images3/f03bf65b4798.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "몬스터 콤보 프로모션의 시즌 2 디자인입니다. 1차의 타이틀 구성을 이어 가면서 시즌 2 표기와 블루 톤 조명으로 변화를 주고, 새 콤보 메뉴(몬도그 · 몬부대 · 몬팝)를 소개했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "옵티멈존PC카페 · 푸드차지"
   },
   {
    "k": "EVENT",
    "v": "옵티멈존 X 몬스터 콤보 시즌 2"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 페이지, 메인 비주얼, PC방 DID, 썸네일, 메뉴 이미지(몬도그 · 몬부대 · 몬팝), 카테고리 배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images2/6d321f736288.jpg",
      "cap": "이벤트 페이지",
      "w": 754,
      "h": 2600
     },
     {
      "src": "images1/2705b9b9a1bd.jpg",
      "cap": "DID",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/ba3368d7a53e.jpg",
      "cap": "썸네일",
      "w": 600,
      "h": 453
     },
     {
      "src": "images1/0054fe703296.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images2/999844dfb802.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images1/3af154491860.jpg",
      "cap": "메뉴 이미지",
      "w": 800,
      "h": 800
     },
     {
      "src": "images3/b470d326b9ec.jpg",
      "cap": "카테고리 배너",
      "w": 800,
      "h": 800
     }
    ]
   }
  ]
 },
 "27": {
  "theme": "light",
  "thumb": "images3/f9aab35d7cd7.jpg",
  "hero": "images3/f9aab35d7cd7.jpg",
  "heroAlt": "프로젝트 로고",
  "overview": "배틀리카 SNS에서 진행한 초성 퀴즈 이벤트 디자인입니다. ‘아마추어 e스포츠 대회를 개최하는 플랫폼 이름은?’이라는 퀴즈를 픽셀 게임 화면처럼 구성했습니다.",
  "summary": [
   {
    "k": "CLIENT",
    "v": "배틀리카"
   },
   {
    "k": "EVENT",
    "v": "배틀리카 초성 퀴즈 이벤트"
   },
   {
    "k": "DELIVERABLES",
    "v": "이벤트 이미지, 당첨자 발표"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Applications",
    "sub": "채널별로 제작한 홍보물입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/2678970089f0.jpg",
      "cap": "이벤트 페이지",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/60f0bab98a63.jpg",
      "cap": "당첨자 발표",
      "w": 1100,
      "h": 1100
     },
     {
      "src": "images2/59eb7d7e9fda.jpg",
      "cap": "당첨자 발표",
      "w": 1100,
      "h": 1100
     }
    ]
   }
  ]
 },
 "38": {
  "theme": "light",
  "thumb": "images2/a824391fefb5.jpg",
  "hero": "images2/a824391fefb5.jpg",
  "heroAlt": "VEC 로고",
  "overview": "VEC SEONGNAM 오버워치 팀의 디자이너로 활동하며 팀 관련 이미지와 팀 브랜딩을 맡았습니다. 2024 오버워치 챔피언스 시리즈(OWCS)와 SOOP 오버워치컵 등 출전 대회 시즌 동안 모든 팀 그래픽을 팀 로고와 퍼플 톤으로 통일했습니다.",
  "summary": [
   {
    "k": "DELIVERABLES",
    "v": "매치데이 · 일정 그래픽, 영입 · 작별 · 감사 인사 이미지, 키링 · 스마트톡 · 스티커"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Match Day",
    "sub": "출전 대회의 매치데이와 일정 그래픽입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/315c9fc5ce85.jpg",
      "cap": "2024 OWCS Stage 2 매치데이",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/061cf07f8ea0.jpg",
      "cap": "2024 OWCS Stage 2 매치데이",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/5ca7a843a490.jpg",
      "cap": "2024 SOOP 오버워치컵 매치데이",
      "w": 1000,
      "h": 1300
     },
     {
      "src": "images1/122736be9105.jpg",
      "cap": "2025 OWCS 매치데이",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/c6212cafbf98.jpg",
      "cap": "2025 OWCS 일정",
      "w": 1080,
      "h": 1920
     }
    ]
   },
   {
    "num": "02",
    "title": "Roster",
    "sub": "선수 · 스태프 영입과 작별, 감사 인사 이미지입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/42b07c4ac3b7.jpg",
      "cap": "웰컴 · 콘텐츠 크리에이터",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/3bae581e7ea9.jpg",
      "cap": "웰컴 · 공동대표",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/70272d83e541.jpg",
      "cap": "작별 인사",
      "w": 1080,
      "h": 1080
     },
     {
      "src": "images3/b8da2052ff11.jpg",
      "cap": "작별 인사",
      "w": 1080,
      "h": 1080
     },
     {
      "src": "images1/3037f4077c64.jpg",
      "cap": "작별 인사",
      "w": 1080,
      "h": 1080
     },
     {
      "src": "images1/1eab90f20ec6.jpg",
      "cap": "작별 인사",
      "w": 1080,
      "h": 1080
     },
     {
      "src": "images2/8dee82f0845c.jpg",
      "cap": "시즌 마무리 감사 인사",
      "w": 1080,
      "h": 1080
     },
     {
      "src": "images2/5d3289c0605c.jpg",
      "cap": "감사 인사",
      "w": 1000,
      "h": 1300
     }
    ]
   },
   {
    "num": "03",
    "title": "Merch",
    "sub": "팀 로고로 만든 굿즈를 실제 사용하는 모습으로 연출한 목업입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/45f52891dbd1.jpg",
      "cap": "아크릴 키링",
      "w": 1067,
      "h": 1600
     },
     {
      "src": "images3/e4d6b1ead151.jpg",
      "cap": "스마트톡 (투명 아크릴 · 투명 그립)",
      "w": 1600,
      "h": 905
     },
     {
      "src": "images2/92b448736ea1.jpg",
      "cap": "스티커 50×50 · 55×45",
      "w": 1600,
      "h": 1000
     }
    ]
   }
  ]
 },
 "39": {
  "theme": "dark",
  "dark": "#0F111D",
  "thumb": "images3/e07189a51628.jpg",
  "hero": "images3/e07189a51628.jpg",
  "heroAlt": "KOV 로고",
  "overview": "한국 발로란트 디스코드 커뮤니티 KOV(VALORANT KR)에서 서버 이미지와 커뮤니티가 여는 대회의 디자인을 맡고 있습니다. 발로란트의 액트가 바뀔 때마다 그 시즌의 분위기에 맞춰 서버 비주얼을 새로 만들고, 레드 · 블루 · 블랙의 KOV 톤으로 정리했습니다.",
  "summary": [
   {
    "k": "DELIVERABLES",
    "v": "액트별 디스코드 서버 배너, 채널 썸네일, 신청 폼 헤더, 대회 공지 · 방송 에셋, 제휴 모집 공지"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Server Banner",
    "sub": "액트가 바뀔 때마다 새로 만든 디스코드 서버 배너입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images1/2a1b50561042.jpg",
      "cap": "디스코드 서버 배너 · Episode 8 Act 2",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/03d2c78ef338.jpg",
      "cap": "디스코드 서버 배너 · Episode 8 Act 3",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/c5af33c14495.jpg",
      "cap": "디스코드 서버 배너 · Episode 9 Act 1",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/4a42686acece.jpg",
      "cap": "디스코드 서버 배너 · Episode 9 Act 2",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/0108a1ea810a.jpg",
      "cap": "디스코드 서버 배너 · Episode 9 Act 3",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/f4a622bcf6c0.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act I",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/33616400ae9d.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act II",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/c818a3c7cabe.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act III",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/3368c3a04e7d.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act IV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/d56d871d770e.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act V",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/8582052fe334.jpg",
      "cap": "디스코드 서버 배너 · Season 25 Act VI",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images2/8a817f762fae.jpg",
      "cap": "디스코드 서버 배너 · Season 26 Act I",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images1/426d0bc7121a.jpg",
      "cap": "디스코드 서버 배너 · Season 26 Act II",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/e4840ebff8fb.jpg",
      "cap": "디스코드 서버 배너 · Season 26 Act II",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/fc08f9d04a71.jpg",
      "cap": "디스코드 서버 배너 · Season 26 Act IV",
      "w": 1600,
      "h": 900
     },
     {
      "src": "images3/b08e1022a302.jpg",
      "cap": "디스코드 서버 배너 · Season 26 Act V",
      "w": 1600,
      "h": 900
     }
    ]
   },
   {
    "num": "02",
    "title": "Channel",
    "sub": "서버 규정 채널 썸네일과 신청 폼 헤더입니다.",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/1b3ec40813e9.jpg",
      "cap": "채널 썸네일 · 게시판규정",
      "w": 500,
      "h": 500
     },
     {
      "src": "images2/7462a01f72f0.jpg",
      "cap": "채널 썸네일 · 기본규정",
      "w": 500,
      "h": 500
     },
     {
      "src": "images1/1ceabe221b7e.jpg",
      "cap": "채널 썸네일 · 등록규정",
      "w": 500,
      "h": 500
     },
     {
      "src": "images2/6879ecab4b2b.jpg",
      "cap": "채널 썸네일 · 스크림규정",
      "w": 500,
      "h": 500
     },
     {
      "src": "images3/c8cf1570a43b.jpg",
      "cap": "채널 썸네일 · 신고규정",
      "w": 500,
      "h": 500
     },
     {
      "src": "images1/3943a2e2a04f.jpg",
      "cap": "채널 썸네일 · 신청양식",
      "w": 500,
      "h": 500
     },
     {
      "src": "images1/1ee1b27a9abe.jpg",
      "cap": "채널 썸네일 · 제재기준",
      "w": 500,
      "h": 500
     },
     {
      "src": "images3/d70654298245.jpg",
      "cap": "신청 폼 헤더",
      "w": 1600,
      "h": 400
     }
    ]
   },
   {
    "num": "03",
    "title": "Tournament",
    "sub": "커뮤니티 대회 공지와 방송 에셋, 제휴 모집 공지입니다.",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/c973beccd21f.jpg",
      "cap": "제3회 KOV 클랜대전 공지",
      "w": 1600,
      "h": 902
     },
     {
      "src": "images1/4cb4fae62b9a.jpg",
      "cap": "KOV VALCUP 방송 에셋",
      "w": 2400,
      "h": 700
     },
     {
      "src": "images1/3884ae51f302.jpg",
      "cap": "제휴 업체 모집 공지",
      "w": 900,
      "h": 1709
     }
    ]
   }
  ]
 },
 "40": {
  "theme": "light",
  "thumb": "images2/50465109d142.jpg",
  "hero": "images2/50465109d142.jpg",
  "heroAlt": "오즈페스티벌 로고",
  "overview": "오즈보드게임카페가 10월 19일(월)부터 25일(일)까지 7일 동안 전 지점을 무료로 개방한 행사 「오즈페스티벌」의 디자인입니다. 이 프로젝트는 생성형 AI를 디자인 공정에 들인 AX 작업입니다. AI로 행사 마스코트를 정면 · 측면 · 후면 T포즈로 먼저 정의하고, 이를 바탕으로 ‘로켓을 탄 우주인’ 컷을 만들어 어느 매체에서든 같은 캐릭터로 쓸 수 있게 했습니다.",
  "summary": [
   {
    "k": "EVENT",
    "v": "오즈페스티벌 · 7일 동안 무료 개방 (10.19 – 10.25)"
   },
   {
    "k": "AX",
    "v": "생성형 AI로 마스코트를 T포즈(정면 · 측면 · 후면)로 정의 → T포즈를 바탕으로 로켓 탑승 컷 제작 · 매체별로 같은 캐릭터 사용"
   },
   {
    "k": "DELIVERABLES",
    "v": "로고, 마스코트 T포즈, 포스터(Green · Yellow), 카드뉴스, 매장 DID, 네이버 플레이스 이미지, X배너"
   }
  ],
  "blocks": [
   {
    "num": "01",
    "title": "Key Visual",
    "sub": "",
    "type": "grid",
    "cols": 2,
    "images": [
     {
      "src": "images3/d09f7c88d53f.jpg",
      "cap": "포스터 · Green 01",
      "w": 1400,
      "h": 1980
     },
     {
      "src": "images2/91d139bc5e6b.jpg",
      "cap": "포스터 · Green 02",
      "w": 1400,
      "h": 1980
     },
     {
      "src": "images3/e19e26feff3e.jpg",
      "cap": "포스터 · Yellow 01",
      "w": 1400,
      "h": 1980
     },
     {
      "src": "images1/28c99ecd20c1.jpg",
      "cap": "포스터 · Yellow 02",
      "w": 1400,
      "h": 1980
     }
    ]
   },
   {
    "num": "02",
    "title": "AX · Draft → T-Pose",
    "sub": "",
    "type": "grid",
    "cols": 1,
    "images": [
     {
      "src": "images3/d5309b3ce65c.jpg",
      "cap": "AI 초안을 정면 · 측면 · 후면 T포즈로 정리해 캐릭터를 정의",
      "w": 2941,
      "h": 1007
     }
    ]
   },
   {
    "num": "03",
    "title": "Applications",
    "sub": "",
    "type": "grid",
    "cols": 3,
    "images": [
     {
      "src": "images1/1867f2e06f66.jpg",
      "cap": "매장 DID 01",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images2/a5d46aa3c630.jpg",
      "cap": "매장 DID 02",
      "w": 1920,
      "h": 1080
     },
     {
      "src": "images1/406a94f63e19.jpg",
      "cap": "네이버 플레이스",
      "w": 1000,
      "h": 1000
     },
     {
      "src": "images1/2339aa1d3f17.jpg",
      "cap": "카드뉴스 · Green 01",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images2/65e65e941daa.jpg",
      "cap": "카드뉴스 · Green 02",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images3/bcb2412aebab.jpg",
      "cap": "X배너 · Green",
      "w": 700,
      "h": 2081
     },
     {
      "src": "images1/1eeadc44544a.jpg",
      "cap": "카드뉴스 · Yellow 01",
      "w": 1080,
      "h": 1350
     },
     {
      "src": "images3/da7b5991850d.jpg",
      "cap": "카드뉴스 · Yellow 02",
      "w": 1080,
      "h": 1350
     }
    ]
   }
  ]
 }
};
    var gridCols = function (c) {
      if (c === 1) return 'columns: 1';
      if (c === 'kv' || c === 2) return 'columns: 2 340px; column-gap: clamp(16px, 1.6vw, 24px)';
      return 'columns: 4 260px; column-gap: clamp(16px, 1.6vw, 24px)';
    };
    var buildBlocks = function (r, th) {
      return (r.blocks || []).map(function (b) {
        return {
          num: b.num, title: b.title, sub: b.sub || '', bandStyle: '',
          muted: th.muted, card: th.card,
          hasVideo: b.video !== undefined, hasEmbed: !!b.video, noEmbed: b.video !== undefined && !b.video, embed: b.video || '', watch: b.video ? 'https://www.youtube.com/watch?v=' + b.video.split('/').pop().split('?')[0] : '', poster: b.poster || '',
          isGrid: b.type === 'grid', isCards: b.type === 'cards', isPalette: b.type === 'palette',
          gridStyle: gridCols(b.cols), radius: '14px', showCap: !b.noCap,
          images: (b.images || []).map(function (im) {
            var ratio = im.w ? im.h / im.w : 0.75, cut = ratio > 2.2;
            return { src: im.src, cap: im.cap, cut: cut, label: (im.cap || '이미지') + ' 크게 보기',
              imgStyle: cut ? 'height: auto; aspect-ratio: 3 / 5; object-fit: cover; object-position: top' : 'height: auto',
              open: function (e) { if (e && e.preventDefault) e.preventDefault(); if (e && e.stopPropagation) e.stopPropagation(); self.play('pluck'); self.openLb(im.src, im.cap || '', im.w, e && e.currentTarget); } };
          }),
          cards: b.cards || [],
          cardCols: b.cols === 1 ? '1fr' : 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', cardRatio: b.cols === 1 ? '16 / 9' : '4 / 3',
          colors: (b.colors || []).map(function (c) {
            return Object.assign({}, c, { style: 'min-height: 180px; border-radius: 18px; padding: 20px 22px; display: flex; flex-direction: column; justify-content: space-between; background: ' + c.bg + '; color: ' + c.fg + ';' + (c.border ? ' box-shadow: inset 0 0 0 1px ' + th.line + ';' : '') });
          }),
          fonts: b.fonts || [], hasFonts: !!(b.fonts && b.fonts.length)
        };
      });
    };
    var toneStyle = function (tone) {
      return tone === 'accent' ? ('background: ' + accent + '; color: #FFFFFF;')
        : tone === 'dark' ? 'background: #111111; color: #FFFFFF;'
        : ('background: ' + (dark ? '#26262B' : '#DCDCD5') + '; color: ' + (dark ? '#F3F3EF' : '#111111') + ';');
    };
    var openProject = function (id) {
      return function (e) {
        if (e && e.preventDefault) e.preventDefault();
        self.play(self.state.openId ? 'pluck' : 'chimeUp', id);
        self.closeLb(); self.setState({ openId: id, curOn: false });
      };
    };
    var thumbBase = 'position: relative; aspect-ratio: 16 / 9; border-radius: 22px; overflow: hidden; display: flex; align-items: center; justify-content: center; ';
    var projects = all
      .filter(function (p) { return self.state.filter === 'all' || p.key === self.state.filter || (p.keys || []).indexOf(self.state.filter) >= 0; })
      .map(function (p) {
        var t = p.tone === 'accent' ? ('background: ' + accent + '; color: #FFFFFF;')
              : p.tone === 'dark' ? 'background: #111111; color: #FFFFFF;'
              : ('background: ' + (dark ? '#26262B' : '#DCDCD5') + '; color: ' + (dark ? '#F3F3EF' : '#111111') + ';');
        var rr = rich[p.id] || {};
        return Object.assign({}, p, { tags: String(p.cat).split(' · ').map(function (x) { return { label: x }; }), thumbStyle: thumbBase + t, open: openProject(p.id), aria: p.title + ' 프로젝트 상세 보기', thumb: rr.thumb || '', hasThumb: !!rr.thumb, noThumb: !rr.thumb, thumbPos: rr.thumbPos || 'center' });
      });

    var cur = null, ci = -1;
    for (var k = 0; k < all.length; k++) { if (all[k].id === this.state.openId) { cur = all[k]; ci = k; } }
    var d = null;
    if (cur) {
      var prev = all[(ci - 1 + all.length) % all.length], next = all[(ci + 1) % all.length];
      var box = 'position: relative; border-radius: 28px; overflow: hidden; display: flex; align-items: center; justify-content: center; ';
      var alt = cur.tone === 'dark' ? 'accent' : (cur.tone === 'accent' ? 'light' : 'dark');
      var r = rich[cur.id] || {};
      var th = r.theme === 'dark'
        ? { bg: r.dark || '#0A0A0A', fg: '#F3F3EF', muted: '#A8A8B0', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)' }
        : { bg: bg, fg: fg, muted: muted, line: line, card: card };
      var blocks = buildBlocks(r, th);
      th.tags = String(cur.cat).split(' · ').map(function (x) { return { label: x }; });
      d = Object.assign({ overview: '[프로젝트 개요 — 어떤 문제를 풀기 위한 프로젝트였는지 2~3문장으로 작성해 주세요.]' }, cur, r, th, {
        hasHero: !!r.hero, noHero: !r.hero, heroAlt: r.heroAlt || cur.title,
        summary: r.summary || [], hasSummary: !!(r.summary && r.summary.length),
        blocks: blocks, noBlocks: blocks.length === 0,
        index: (ci + 1 < 10 ? '0' : '') + (ci + 1), total: (all.length < 10 ? '0' : '') + all.length,
        heroStyle: box + 'aspect-ratio: 16 / 9; ' + toneStyle(cur.tone),
        galA: box + 'aspect-ratio: 4 / 5; ' + toneStyle(alt),
        galB: box + 'aspect-ratio: 4 / 5; ' + toneStyle(cur.tone === 'light' ? 'accent' : 'light'),
        galC: box + 'aspect-ratio: 21 / 9; ' + toneStyle(cur.tone),
        prevTitle: prev.title, nextTitle: next.title,
        goPrev: openProject(prev.id), goNext: openProject(next.id)
      });
    }

    var defs = [['all', 'All'], ['branding', 'Branding'], ['esports', 'e-Sports'], ['uiux', 'UI/UX'], ['md', 'MD'], ['oap', 'OAP'], ['promotion', 'Promotion']];
    var filters = defs.map(function (d) {
      var on = self.state.filter === d[0];
      return {
        label: d[1],
        pressed: on ? 'true' : 'false',
        pick: function () { self.play('pluck', defs.indexOf(d) * 2); self.setState({ filter: d[0] }); },
        style: 'min-height: 44px; padding: 0 20px; border-radius: 999px; cursor: pointer; font-family: Archivo, sans-serif; font-weight: 700; font-size: 14px; border: 1px solid ' + fg + '; background: ' + (on ? fg : 'transparent') + '; color: ' + (on ? bg : fg) + ';'
      };
    });

    return {
      accent: accent, accent2: accent2, bg: bg, fg: fg, muted: muted, line: line, card: card,
      darkOn: dark, darkOff: !dark,
      darkChecked: dark ? 'true' : 'false',
      trackBg: dark ? accent : (dark ? '#3A3A40' : '#C9C9C2'),
      knobX: dark ? 'translateX(24px)' : 'translateX(0)',
      toggleMode: function () { self.play(dark ? 'chimeUp' : 'chimeDown'); self.setState({ dark: !dark }); },
      soundOn: !!this.state.sound,
      soundOff: !this.state.sound,
      soundLabel: this.state.sound ? 'SOUND ON' : 'SOUND OFF',
      soundAria: this.state.sound ? '효과음 끄기' : '효과음 켜기',
      toggleSound: function () {
        var next = !self.state.sound;
        self.setState({ sound: next }, function () { if (next) { self.audio(true); setTimeout(function () { self.play('chimeUp'); }, 30); } });
      },
      pillsRef: function (el) { self.pillsEl = el; },
      cursorRef: function (el) { self.cursorEl = el; },
      curClass: this.state.curOn && !this.state.openId ? 'cur-dot on' : 'cur-dot',
      detailOpen: !!d,
      d: d || { tags: [], scope: [], summary: [], blocks: [], process: [] },
      detailRef: function (el) { self.bindDetail(el); },
      closeDetail: function () {
        self.closeLb(); self.play('chimeDown');
        self.setState({ openId: null }, function () { if (self.returnFocus && self.returnFocus.focus) self.returnFocus.focus(); });
      },
      onDetailKey: function (e) {
        if (e.key === 'Escape') { e.stopPropagation(); if (self.lbEl) { self.closeLb(); return; } self.play('chimeDown'); self.setState({ openId: null }, function () { if (self.returnFocus && self.returnFocus.focus) self.returnFocus.focus(); }); return; }
        if (e.key === 'Tab' && self.detailEl) { var f = Array.prototype.filter.call(self.detailEl.querySelectorAll('a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])'), function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && (document.activeElement === a || document.activeElement === self.detailEl)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
      },
      onPillsMove: function (e) {
        var ul = self.pillsEl; if (!ul) return;
        var r = ul.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
        var p = self.mouse;
        var hit = e.target && e.target.closest ? e.target.closest('.body') : null;
        if (hit !== self.hoverEl) {
          self.hoverEl = hit;
          if (hit && self.bodies) self.bodies.forEach(function (bd) {
            if (bd.el !== hit) return;
            var ang = Math.atan2(bd.y - y, bd.x - x) + (Math.random() - 0.5) * 1.6;
            var pw = 520 + Math.random() * 380;
            var vxm = p ? p.vx : 0;
            bd.vx += Math.cos(ang) * pw + vxm * 0.35;
            bd.vy += Math.min(-380, Math.sin(ang) * pw) - 260;
            bd.sv -= 2.4;
          });
        }
        var dtm = p ? Math.max(8, now - p.t) / 1000 : 0.016;
        var nvx = p ? (x - p.x) / dtm : 0, nvy = p ? (y - p.y) / dtm : 0;
        var sm = p ? 0.35 : 1;
        self.mouse = { x: x, y: y, t: now, vx: p ? p.vx + (nvx - p.vx) * sm : 0, vy: p ? p.vy + (nvy - p.vy) * sm : 0 };
      },
      onPillsLeave: function () { self.mouse = null; self.hoverEl = null; },
      onWorkMove: function (e) {
        if (self.cursorEl) self.cursorEl.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
        var over = !!(e.target && e.target.closest && e.target.closest('.card'));
        if (over !== self.state.curOn) self.setState({ curOn: over });
      },
      onWorkLeave: function () { if (self.state.curOn) self.setState({ curOn: false }); },
      onOver: function (e) {
        var hit = self.findSfx(e.target);
        if (!hit) { self.lastEl = null; return; }
        if (hit.el === self.lastEl) return;
        self.lastEl = hit.el;
        var now = Date.now(); if (now - self.lastAt < 35) return; self.lastAt = now;
        self.play(hit.kind, hit.n);
      },
      onDown: function (e) {
        self.audio(true);
        var hit = self.findSfx(e.target);
        if (hit && (hit.kind === 'pop' || hit.kind === 'tick')) self.play('thock');
      },
      heroClub: (this.props.hero ?? 'Club') === 'Club',
      heroEditorial: this.props.hero === 'Editorial',
      heroClassic: this.props.hero === 'Classic',
      projectCount: all.length,
      floatOn: !!this.state.scrolled,
      tagColor: dark ? '#8EA0FF' : accent,
      heroPick: {
        branding: function () { self.setState({ filter: 'branding' }); },
        uiux: function () { self.setState({ filter: 'uiux' }); },
        esports: function () { self.setState({ filter: 'esports' }); },
        all: function () { self.setState({ filter: 'all' }); }
      },
      floatBg: dark ? 'rgba(23,23,26,.82)' : 'rgba(243,243,239,.82)',
      projects: projects,
      noProjects: projects.length === 0,
      filters: filters
    };
  }
}
mount(Component, PROPS, TEMPLATE, document.getElementById("app"));
})();
