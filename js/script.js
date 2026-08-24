'use strict';

window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

(function () {
  document.addEventListener('DOMContentLoaded', function () {

    var translations = {
      nav_home: { en: 'Home', am: 'መነሻ' },
      nav_origins: { en: 'Origins', am: 'መገኛ ስፍራዎች' },
      nav_about: { en: 'About', am: 'ስለ እኛ' },
      nav_process: { en: 'Process', am: 'ሂደት' },
      nav_contact: { en: 'Contact', am: 'አግኙን' },
      logo_sub: { en: 'Export · Ethiopia', am: 'ወደ ውጭ መላክ · ኢትዮጵያ' },

      hero_eyebrow: { en: '100% Traceable Single-Origin Export', am: '100% ሊታወቅ የሚችል ነጠላ-መገኛ ወደ ውጭ መላክ' },
      hero_h1: { en: 'From Soil to Your Cup, Traced Every Step', am: 'ከአፈር እስከ ስኒዎ፣ በእያንዳንዱ እርምጃ የሚታወቅ' },
      hero_p: { en: 'Premium single-origin Ethiopian coffee — Sidama, Yirgacheffe & Guji — with full digital and physical traceability from smallholder farmers directly to port.', am: 'ከሲዳማ፣ ይርጋጨፌ እና ጉጂ የተገኘ ከፍተኛ ጥራት ያለው ነጠላ-መገኛ የኢትዮጵያ ቡና — ከአነስተኛ ገበሬዎች ጀምሮ እስከ ወደብ ድረስ ሙሉ ዲጂታልና አካላዊ ክትትል ያለው።' },
      hero_btn1: { en: 'Request a Sample', am: 'ናሙና ይጠይቁ' },
      hero_btn2: { en: 'Explore Origins', am: 'መገኛ ስፍራዎችን ያስሱ' },
      stat1_b: { en: 'Established 2016 E.C. (≈2024 G.C.)', am: 'የተመሰረተ በ2016 ዓ.ም. (≈2024 እ.ኤ.አ.)' },
      stat1_span: { en: 'Harvest Legacy', am: 'የምርት ውርስ' },
      stat2_b: { en: '12 Stations', am: '12 ጣቢያዎች' },
      stat2_span: { en: 'Washing & Drying', am: 'ማጠቢያና ማድረቂያ' },
      stat3_b: { en: '3 Regions', am: '3 ክልሎች' },
      stat3_span: { en: 'Sidama, Yirgacheffe, Guji', am: 'ሲዳማ፣ ይርጋጨፌ፣ ጉጂ' },
      stat4_b: { en: '2,400+ Tons', am: '2,400+ ቶን' },
      stat4_span: { en: 'Exported Annually', am: 'በዓመት የሚላክ' },

      why_eyebrow: { en: 'Our Story', am: 'ታሪካችን' },
      why_h2: { en: 'Why Lalo Coffee', am: 'ለምን ላሎ ቡና' },
      why_p1: { en: 'Lalo Coffee sources and harvests premium Arabica coffee from the renowned highlands of Guji, Yirgacheffe, and Sidama in Ethiopia. Our coffees are carefully selected from high-altitude farms, where ideal growing conditions produce distinctive cup profiles with exceptional quality and traceability.', am: 'ላሎ ቡና ከኢትዮጵያ ታዋቂ የተራራማ አካባቢዎች ማለትም ከጉጂ፣ ይርጋጨፌ እና ሲዳማ ከፍተኛ ጥራት ያለው አረቢካ ቡናን ያመርታል እንዲሁም ይሰበስባል። ቡናዎቻችን ተስማሚ የእድገት ሁኔታዎች ካሉባቸው ከፍታማ እርሻዎች በጥንቃቄ የተመረጡ ሲሆኑ፣ ልዩ ጣዕም ያለው እና ሙሉ ክትትል የሚደረግበት ከፍተኛ ጥራት ያለው ውጤት ያስገኛሉ።' },
      why_p2: { en: 'We export both <strong>Grade 1 (G1)</strong> and <strong>specialty-grade</strong> coffee, with every lot backed by rigorous <strong>coffee testing</strong> — from moisture and defect analysis to full Q-Grader cupping — before it ever leaves Ethiopia.', am: 'እኛ <strong>ደረጃ 1 (G1)</strong> እና <strong>የስፔሻልቲ ደረጃ</strong> ቡናን ወደ ውጭ እንልካለን፣ እያንዳንዱ ጭነትም ኢትዮጵያን ከመልቀቁ በፊት በጥብቅ <strong>የቡና ምርመራ (ኮፊ ቴስቲንግ)</strong> — ከእርጥበትና ከጉድለት ትንተና እስከ ሙሉ የQ-ግሬደር ኩፒንግ ድረስ — የተረጋገጠ ነው።' },

      origins_eyebrow: { en: 'Territories of Character', am: 'የባህርይ ግዛቶች' },
      origins_h2: { en: 'Our Sourcing Origins', am: 'የምንገዛባቸው መገኛ ስፍራዎች' },
      sidama_alt: { en: '1,900 – 2,200m · Indigenous Landraces', am: '1,900 – 2,200ሜ · የአገር በቀል ዝርያዎች' },
      sidama_p: { en: 'Deep, crisp profile with signature berry, dynamic lemon-citrus acidity, and a smooth honey finish.', am: 'ጥልቅና ንፁህ ጣዕም ያለው፣ የተለየ የቤሪ ጣዕም፣ ንቁ የሎሚ አሲድነት እና ለስላሳ የማር መጨረሻ ያለው።' },
      sidama_process: { en: 'Washed / Natural', am: 'የታጠበ / የተፈጥሮ' },
      sidama_notes: { en: 'Lemon, Blueberry, Honey', am: 'ሎሚ፣ ብሉቤሪ፣ ማር' },
      yirg_alt: { en: '1,850 – 2,100m · Kurume & Dega', am: '1,850 – 2,100ሜ · ኩሩሜ እና ደጋ' },
      yirg_p: { en: 'Explosive floral jasmine bouquet, elegant black tea-like clarity, and a complex bergamot finish.', am: 'ኃይለኛ የያስሚን አበባ ሽታ፣ የጥቁር ሻይ የመሰለ ግልጽነት እና ውስብስብ የበርጋሞት መጨረሻ ያለው።' },
      yirg_process: { en: 'Fully Washed', am: 'ሙሉ በሙሉ የታጠበ' },
      yirg_notes: { en: 'Jasmine, Bergamot', am: 'ያስሚን፣ በርጋሞት' },
      guji_alt: { en: '2,000 – 2,300m · 74110 & 74112', am: '2,000 – 2,300ሜ · 74110 እና 74112' },
      guji_p: { en: 'Deep rich stone fruit sweetness, cocoa undertones, with complex rose and cardamom notes.', am: 'ጥልቅና ሀብታም የድንጋይ ፍራፍሬ ጣፋጭነት፣ የኮኮዋ ስሜት፣ ውስብስብ የጽጌረዳና የካርዳሞም ማስታወሻዎች ያለው።' },
      guji_process: { en: 'Washed / Honey / Natural', am: 'የታጠበ / ሃኒ / የተፈጥሮ' },
      guji_notes: { en: 'Peach, Chocolate, Rose', am: 'ኮክ፣ ቸኮሌት፣ ጽጌረዳ' },
      tag_process: { en: 'Process', am: 'ሂደት' },
      tag_notes: { en: 'Notes', am: 'ማስታወሻዎች' },

      docs_eyebrow: { en: 'Verification', am: 'ማረጋገጫ' },
      docs_h2: { en: 'Certifications & Documents', am: 'ሰርተፊኬቶችና ሰነዶች' },
      docs_intro: { en: 'We only state what we can verify. The documents below are shared with every shipment or on request — nothing is implied beyond what is listed here.', am: 'የምንናገረውን ብቻ እናረጋግጣለን። ከታች ያሉት ሰነዶች በእያንዳንዱ ጭነት ወይም በጥያቄ ይጋራሉ — እዚህ ከተዘረዘረው ባሻገር ምንም አይጠቀስም።' },
      doc_business: { en: 'Business Registration', am: 'የንግድ ምዝገባ' },
      doc_export_license: { en: 'Export License', am: 'የወደ ውጭ መላክ ፍቃድ' },
      doc_phyto: { en: 'Phytosanitary Certificate', am: 'የጤና ሰርተፊኬት (Phytosanitary)' },
      doc_origin_cert: { en: 'Certificate of Origin', am: 'የመነሻ ሰርተፊኬት' },
      doc_invoice: { en: 'Commercial Invoice', am: 'የንግድ ኢንቮይስ' },
      doc_packing: { en: 'Packing List', am: 'የማሸጊያ ዝርዝር' },
      doc_qc: { en: 'Quality Inspection Reports', am: 'የጥራት ቁጥጥር ሪፖርቶች' },
      doc_samples: { en: 'Samples', am: 'ናሙናዎች' },
      doc_status_request: { en: 'Available Upon Request', am: 'በጥያቄ ይገኛል' },
      doc_status_shipment: { en: 'Provided with Shipment', am: 'ከጭነት ጋር ይቀርባል' },
      doc_status_available: { en: 'Provided When Available', am: 'በሚገኝበት ጊዜ ይቀርባል' },

      principles_eyebrow: { en: 'The Lalo Standard', am: 'የላሎ ደረጃ' },
      principles_h2: { en: 'What We Offer', am: 'የምናቀርበው' },
      trace_h3: { en: 'Traceable', am: 'ሊታወቅ የሚችል' },
      trace_p: { en: 'Every lot is documented from cherry to cup — cultivation, harvesting, milling, preparation, and export are all recorded at each stage.', am: 'እያንዳንዱ ጭነት ከቼሪ እስከ ስኒ ድረስ በሰነድ የተያዘ ነው — እርባታ፣ መሰብሰብ፣ መፍጨት፣ ዝግጅትና ወደ ውጭ መላክ በእያንዳንዱ ደረጃ ይመዘገባል።' },
      trace_li1: { en: 'Digital lot records tied to each washing station', am: 'ከእያንዳንዱ ማጠቢያ ጣቢያ ጋር የተያያዘ ዲጂታል የጭነት መዝገብ' },
      trace_li2: { en: 'Single-origin micro-lot separation on request', am: 'እንደተጠየቀው ነጠላ-መገኛ ማይክሮ-ሎት መለያየት' },
      trace_li3: { en: 'QR-linked reports your roastery can share with customers', am: 'የቆራጩ ቤት ከደንበኞች ጋር ሊያካፍል የሚችል በQR የተገናኘ ሪፖርት' },
      sust_h3: { en: 'Sustainable', am: 'ዘላቂ' },
      sust_p: { en: 'Sustainability runs through our whole supply chain, from cultivation to cup, addressing both climate impact and farmer livelihoods.', am: 'ዘላቂነት ከእርባታ እስከ ስኒ ድረስ በመላው የአቅርቦት ሰንሰለታችን ውስጥ ያልፋል፣ የአየር ንብረት ተጽዕኖንም ሆነ የገበሬዎችን ኑሮ ይመለከታል።' },
      sust_li1: { en: 'Agroforestry practices that reduce deforestation', am: 'ደን መጨፍጨፍን የሚቀንሱ የግብርና-ደን ልማዶች' },
      sust_li2: { en: 'Fair, guaranteed compensation for growers', am: 'ለገበሬዎች ፍትሃዊና ዋስትና ያለው ክፍያ' },
      sust_li3: { en: 'Long-term climate resilience investment', am: 'የረጅም ጊዜ የአየር ንብረት መቋቋሚያ ኢንቨስትመንት' },
      exc_h3: { en: 'Exceptional', am: 'ልዩ' },
      exc_p: { en: "Quality isn't a spot check — it's a discipline applied at every washing station and reinforced by our own cupping lab before a single bag leaves Ethiopia.", am: 'ጥራት በአጋጣሚ የሚረጋገጥ አይደለም — በእያንዳንዱ ማጠቢያ ጣቢያ የሚተገበርና አንድም ከረጢት ኢትዮጵያን ከመልቀቁ በፊት በራሳችን የኩፒንግ ላብራቶሪ የሚጠናከር ዲሲፕሊን ነው።' },
      exc_li1: { en: 'Resident Q-Graders score every harvest, SCA 84–90+', am: 'የቋሚ Q-ግሬደሮች እያንዳንዱን ምርት ይመዝናሉ፣ SCA 84–90+' },
      exc_li2: { en: 'Physical pre-shipment samples verify every claim', am: 'አካላዊ የቅድመ-መላኪያ ናሙናዎች እያንዳንዱን ማረጋገጫ ያረጋግጣሉ' },
      exc_li3: { en: 'Consistent flavor profiles lot after lot, season after season', am: 'ከጭነት እስከ ጭነት፣ ከወቅት እስከ ወቅት ወጥ የሆነ ጣዕም' },
      exc_li4: { en: 'Agronomist support that keeps quality improving at the farm level, not just at export', am: 'ጥራትን ከወደብ ብቻ ሳይሆን በእርሻ ደረጃም እያሻሻለ የሚያቆይ የግብርና ባለሙያ ድጋፍ' },

      trusted_eyebrow: { en: 'A Sourcing Standard', am: 'የግዢ ደረጃ' },
      trusted_h2: { en: 'Client Testimonials', am: 'የደንበኞች አስተያየት' },
      testi_placeholder: { en: 'Genuine client testimonials will be published here as soon as real customers share their experience working with Lalo Coffee. If you are a current buyer and would like to share your feedback, we would love to hear from you.', am: 'እውነተኛ ደንበኞች ከላሎ ቡና ጋር የሰሩበትን ልምድ እንደጋሩ እውነተኛ የደንበኞች ምስክርነት እዚህ ይታተማል። የአሁኑ ገዢ ከሆኑ እና አስተያየትዎን ማጋራት ከፈለጉ፣ በደስታ እንቀበላለን።' },
      testi_cta: { en: 'Share your feedback', am: 'አስተያየትዎን ያጋሩ' },

      process_eyebrow: { en: 'Meticulous Craftsmanship', am: 'ጥንቃቄ የተሞላበት ጥበብ' },
      process_h2: { en: 'From Cherry to Container', am: 'ከቼሪ እስከ ኮንቴይነር' },
      step1_num: { en: 'STEP 01', am: 'ደረጃ 01' },
      step1_h3: { en: 'Selective Harvesting', am: 'መራጭ አዝመራ' },
      step1_p: { en: 'We collect only deep-red, fully matured coffee cherries. Farmers inspect each harvest point continuously to eliminate defects before processing begins.', am: 'ሙሉ በሙሉ የበሰሉ ጥቁር-ቀይ የቡና ቼሪዎችን ብቻ እንሰበስባለን። ገበሬዎች ማቀነባበር ከመጀመሩ በፊት ጉድለቶችን ለማስወገድ በየደረጃው ይመረምራሉ።' },
      step2_num: { en: 'STEP 02', am: 'ደረጃ 02' },
      step2_h3: { en: 'Eco-Pulping & Drying', am: 'ኢኮ-ፑልፒንግ እና ማድረቅ' },
      step2_p: { en: 'Fully washed processing with pristine spring water, then hand-sorted and sun-dried on raised African beds for even, controlled moisture loss.', am: 'ንፁህ የምንጭ ውሃ በመጠቀም ሙሉ በሙሉ የታጠበ ማቀነባበሪያ፣ ከዚያም በእጅ ተለይቶ በተነሱ የአፍሪካ አልጋዎች ላይ በፀሐይ የሚደርቅ ሲሆን ወጥ የሆነ የቁጥጥር እርጥበት መቀነስን ያረጋግጣል።' },
      step3_num: { en: 'STEP 03', am: 'ደረጃ 03' },
      step3_h3: { en: 'Q-Grader Cupping', am: 'የQ-ግሬደር ኩፒንግ' },
      step3_p: { en: 'Each batch undergoes rigorous sensory profile cupping in our resident lab to ensure SCA scoring and export compliance before it ships.', am: 'እያንዳንዱ ጭነት ከመላኩ በፊት SCA ነጥብን እና የወደብ ውጪ መላክ ተስማሚነትን ለማረጋገጥ በቋሚ ላብራቶሪያችን ውስጥ ጥብቅ የስሜት ህዋሳት ኩፒንግ ይደረግለታል።' },
      step4_num: { en: 'STEP 04', am: 'ደረጃ 04' },
      step4_h3: { en: 'Port Delivery', am: 'ወደ ወደብ ማድረስ' },
      step4_p: { en: 'Containerized shipping via Djibouti port with oxygen-barrier liners. Dedicated freight tracking guarantees safe arrival at your port of call.', am: 'በኦክስጅን-መከላከያ ሽፋን በኮንቴይነር በኩል በጅቡቲ ወደብ በኩል የሚላክ ጭነት። ልዩ የጭነት ክትትል ወደ ወደብዎ ደህንነቱ የተጠበቀ መድረስን ያረጋግጣል።' },

      cta_eyebrow: { en: 'Get Started', am: 'ይጀምሩ' },
      cta_h2: { en: 'Start Sourcing Ethiopian Excellence', am: 'የኢትዮጵያን ምርጥ ቡና መግዛት ይጀምሩ' },
      cta_p: { en: "Tell us what you're looking for — origin, process, or target SCA score — and our sourcing team will follow up with a tailored sample plan within 48 hours.", am: 'የሚፈልጉትን ይንገሩን — መገኛ፣ ሂደት ወይም የSCA ነጥብ ግብ — የግዢ ቡድናችንም በ48 ሰዓታት ውስጥ የተዘጋጀ የናሙና እቅድ ይዞ ይመልስልዎታል።' },
      cta_markets: { en: 'Serving international coffee roasters, importers and distributors, with a primary focus on Europe, North America, the Middle East and East Asia.', am: 'ከአለም አቀፍ የቡና ሮስተሮች፣ አስመጪዎች እና አከፋፋዮች ጋር በመስራት ላይ — በዋነኝነት በአውሮፓ፣ ሰሜን አሜሪካ፣ መካከለኛው ምስራቅ እና ምስራቅ እስያ ላይ ያተኮረ።' },
      cupping_lab_label: { en: 'Cupping Lab', am: 'የኩፒንግ ላብራቶሪ' },
      map_btn: { en: 'Open in Google Maps', am: 'በGoogle ካርታ ላይ ክፈት' },
      contact_h3: { en: 'Direct Contact', am: 'ቀጥተኛ ግንኙነት' },
      contact_whatsapp: { en: 'WhatsApp', am: 'ዋትስአፕ' },
      contact_address: { en: 'Addis Ababa, Ethiopia', am: 'አዲስ አበባ፣ ኢትዮጵያ' },
      contact_hours: { en: 'Mon–Sat 8:00 AM – 6:00 PM (EAT, UTC+3) · Sun Closed', am: 'ከሰኞ እስከ ቅዳሜ 8:00 AM – 6:00 PM (EAT, UTC+3) · እሁድ ተዘግቷል' },

      form_company_label: { en: 'Company Name *', am: 'የድርጅት ስም *' },
      form_company_ph: { en: 'e.g., Summit Coffee Roasters', am: 'ለምሳሌ፦ Summit Coffee Roasters' },
      form_email_label: { en: 'Contact Email *', am: 'የኢሜይል አድራሻ *' },
      form_email_ph: { en: 'e.g., green-buyer@summit.com', am: 'ለምሳሌ፦ green-buyer@summit.com' },
      form_volume_label: { en: 'Volume Interest *', am: 'የፍላጎት መጠን *' },
      form_volume_opt1: { en: 'LCL (Less than Container Load)', am: 'LCL (ከኮንቴይነር ያነሰ ጭነት)' },
      form_volume_opt2: { en: 'FCL (Full Container Load)', am: 'FCL (ሙሉ ኮንቴይነር ጭነት)' },
      form_volume_opt3: { en: 'Not sure yet', am: 'እስካሁን እርግጠኛ አይደለሁም' },
      form_volume_ph: { en: 'Select volume interest', am: 'የፍላጎት መጠን ይምረጡ' },
      form_message_label: { en: 'Message / Target Profile', am: 'መልእክት / የታለመ መገለጫ' },
      form_message_ph: { en: 'Notes on preferred origins (Guji, Yirgacheffe, Sidama), processes, or target SCA scores...', am: 'ስለሚመርጡት መገኛ (ጉጂ፣ ይርጋጨፌ፣ ሲዳማ)፣ ሂደት ወይም የSCA ነጥብ ግብ ማስታወሻዎች...' },
      form_submit_btn: { en: 'Request Your Sample', am: 'ናሙናዎን ይጠይቁ' },

      faq_eyebrow: { en: 'Information Hub', am: 'የመረጃ ማዕከል' },
      faq_h2: { en: 'Frequently Asked Questions', am: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች' },
      faq1_q: { en: 'What are your minimum order quantities (MOQ)?', am: 'ዝቅተኛ የትዕዛዝ መጠንዎ (MOQ) ስንት ነው?' },
      faq1_a: { en: 'Our standard MOQ starts at 50 bags (approx. 3,000kg) for Less than Container Loads (LCL). Full Container Loads (FCL) are optimized at 320 bags.', am: 'መደበኛ MOQ ለ LCL 50 ከረጢቶች (በግምት 3,000ኪ.ግ) ጀምሮ ሲሆን፣ FCL ደግሞ በ320 ከረጢቶች የተመቻቸ ነው።' },
      faq2_q: { en: 'Which documents and certifications do you provide?', am: 'ምን ዓይነት ሰነዶችና ሰርተፊኬቶች ያቀርባሉ?' },
      faq2_a: { en: 'We share our business registration and export license on request. Every shipment is accompanied by its phytosanitary certificate, certificate of origin, commercial invoice, packing list, and quality inspection reports when available. Physical samples are available on request.', am: 'የንግድ ምዝገባችንን እና የወደ ውጭ መላክ ፍቃዳችንን በጥያቄ እናጋራለን። እያንዳንዱ ጭነት የጤና ሰርተፊኬት፣ የመነሻ ሰርተፊኬት፣ የንግድ ኢንቮይስ፣ የማሸጊያ ዝርዝር እና በሚገኝበት ጊዜ የጥራት ቁጥጥር ሪፖርቶች ይዟል። አካላዊ ናሙናዎች በጥያቄ ይገኛሉ።' },
      faq3_q: { en: 'What is the typical lead time to port?', am: 'ወደ ወደብ የሚወስደው መደበኛ ጊዜ ስንት ነው?' },
      faq3_a: { en: 'Most orders reach Djibouti port within 4–6 weeks of confirmation, depending on harvest season and container availability.', am: 'አብዛኞቹ ትዕዛዞች ትዕዛዝ ከተረጋገጠ ከ4–6 ሳምንታት ውስጥ የጅቡቲ ወደብ ይደርሳሉ፣ እንደ አዝመራ ወቅትና የኮንቴይነር መገኘት ይለያያል።' },
      faq4_q: { en: 'Do you offer pre-shipment samples?', am: 'የቅድመ-መላኪያ ናሙናዎችን ያቀርባሉ?' },
      faq4_a: { en: 'Yes — physical pre-shipment batch samples are dispatched within 72 hours of harvest consolidation so you can verify quality before committing.', am: 'አዎ — አካላዊ የቅድመ-መላኪያ ናሙናዎች ምርቱ ከተጠናቀቀ በ72 ሰዓታት ውስጥ ይላካሉ፣ ስለዚህ ከመወሰንዎ በፊት ጥራትን ማረጋገጥ ይችላሉ።' },
      faq5_q: { en: 'Which ports do you ship from?', am: 'ከየትኞቹ ወደቦች ይልካሉ?' },
      faq5_a: { en: 'We ship primarily via Djibouti port, with containerized, oxygen-barrier-lined loads and dedicated freight tracking to your destination port.', am: 'በዋነኝነት በጅቡቲ ወደብ በኩል እንልካለን፣ በኦክስጅን-መከላከያ ሽፋን ኮንቴይነር ጭነት እና ልዩ የጭነት ክትትል ወደ መዳረሻ ወደብዎ።' },
      faq6_q: { en: 'What are your business hours?', am: 'የስራ ሰዓቶችዎ ስንት ናቸው?' },
      faq6_a: { en: 'We work Monday to Saturday, 8:00 AM – 6:00 PM (EAT, UTC+3), and are closed on Sundays and Ethiopian public holidays.', am: 'ከሰኞ እስከ ቅዳሜ 8:00 AM – 6:00 PM (EAT, UTC+3) እንሰራለን፣ እሁድ እና የኢትዮጵያ የበዓል ቀናት ተዘግተን እንቆያለን።' },

      footer_tagline: { en: 'Premium direct trade Ethiopian coffee exports<br>Addis Ababa, Ethiopia', am: 'ከፍተኛ ጥራት ያለው ቀጥተኛ ንግድ የኢትዮጵያ ቡና ወደ ውጭ መላክ<br>አዲስ አበባ፣ ኢትዮጵያ' },
      footer_bottom: { en: '© 2026 Lalo Coffee Export. Addis Ababa, Ethiopia.', am: '© 2026 ላሎ ቡና ወደ ውጭ መላኪያ። አዲስ አበባ፣ ኢትዮጵያ።' },
      footer_contact_h: { en: 'Contact', am: 'አግኙን' },
      footer_whatsapp: { en: 'WhatsApp', am: 'ዋትስአፕ' },
      footer_follow_h: { en: 'Follow', am: 'ይከተሉን' },
      footer_cookies: { en: 'Cookie Preferences', am: 'የኩኪ ምርጫዎች' },

      consent_intro: { en: 'We use a privacy-friendly analytics tool to understand how visitors use our site. Analytics only load after you accept.', am: 'ጎብኚዎች ጣቢያችንን እንዴት እንደሚጠቀሙ ለመረዳት ግላዊነትን የሚያከብር የትንታኔ መሳሪያ እንጠቀማለን። ትንታኔዎች የሚጫኑት ከተቀበሉ በኋላ ብቻ ነው።' },
      consent_accept: { en: 'Accept All', am: 'ሁሉንም ተቀበል' },
      consent_reject: { en: 'Reject Non-Essential', am: 'አስፈላጊ ያልሆኑትን ውድቅ አድርግ' },
      consent_manage: { en: 'Manage Preferences', am: 'ምርጫዎችን አስተዳድር' },
      consent_modal_h: { en: 'Cookie Preferences', am: 'የኩኪ ምርጫዎች' },
      consent_modal_intro: { en: 'You control which data we collect. Analytics help us understand what matters to buyers so we can improve the site.', am: 'የምንሰበስበውን መረጃ እርስዎ ይቆጣጠራሉ። ትንታኔዎች ለገዢዎች ምን አስፈላጊ እንደሆነ እንድንረዳ ይረዱናል።' },
      consent_analytics: { en: 'Analytics & statistics (Google Analytics 4)', am: 'ትንታኔዎችና ስታቲስቲክስ (Google Analytics 4)' },
      consent_save: { en: 'Save Preferences', am: 'ምርጫዎችን አስቀምጥ' },
      consent_cancel: { en: 'Cancel', am: 'ሰርዝ' },

      toggle_dark: { en: 'Dark', am: 'ጨለማ' },
      toggle_light: { en: 'Light', am: 'ብርሃን' },
      theme_aria: { en: 'Toggle dark mode', am: 'የጨለማ ሁነታ መቀያየሪያ' },
      lang_aria: { en: 'Switch language', am: 'ቋንቋ መቀያየሪያ' },
      menu_aria: { en: 'Menu', am: 'ምናሌ' },
      back_top: { en: 'Back to top', am: 'ወደ ላይ ተመለስ' },
      form_required: { en: 'This field is required.', am: 'ይህ መስክ ይፈለጋል።' },
      form_error_company: { en: 'Please enter your company name.', am: 'እባክዎ የድርጅት ስም ያስገቡ።' },
      form_error_email: { en: 'Please enter a valid email address.', am: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።' },
      form_error_general: { en: 'Please fix the highlighted fields and try again.', am: 'እባክዎ የተጠቆሙትን መስኮች አርሙ እንደገና ይሞክሩ።' },
      form_sending: { en: 'Sending your request…', am: 'ጥያቄዎን በመላክ ላይ…' },
      form_success: { en: 'Thank you — your request has been sent. Our sourcing team will reply within 48 hours.', am: 'እናመሰግናለን — ጥያቄዎ ተልኳል። የግዢ ቡድናችን በ48 ሰዓታት ውስጥ ይመልስልዎታል።' },
      form_fallback: { en: "We couldn't send automatically, so your email app has opened with the details — just press send.", am: 'በራስ-ሰር መላክ አልተቻለም፣ ስለዚህ የኢሜይል መተግበሪያዎ በዝርዝሩ ተከፍቷል — መላክን ብቻ ይጫኑ።' },
      form_error_network: { en: 'Something went wrong. Please email lalocoffee22@gmail.com directly, or try again.', am: 'ስህተት ተከስቷል። እባክዎ በቀጥታ lalocoffee22@gmail.com ይጻፉ፣ ወይም እንደገና ይሞክሩ።' },
      form_note: { en: 'We only use your details to respond to your enquiry and never share them.', am: 'ዝርዝሮችዎን ለጥያቄዎ መልስ ብቻ እንጠቀማለን እንጂ በጭራሽ አንጋራም።' },

      founder_eyebrow: { en: 'The Person Behind The Cup', am: 'ከስኒው ጀርባ ያለው ሰው' },
      founder_h2: { en: 'Meet Our Founder & Team', am: 'መስራቻችንን እና ቡድናችንን ይወቁ' },
      founder_slide1_name: { en: 'Tarikegn Degife', am: 'ታሪክኝ ደግፌ' },
      founder_slide1_role: { en: 'Founder & CEO, Lalo Coffee', am: 'መስራች እና ዋና ስራ አስኪያጅ፣ ላሎ ቡና' },
      founder_slide2_name: { en: 'In the field', am: 'በሜዳ ላይ' },
      founder_slide2_role: { en: 'With smallholder farmers, Sidama', am: 'ከአነስተኛ ገበሬዎች ጋር፣ ሲዳማ' },
      founder_slide3_name: { en: 'The Lalo Coffee Team', am: 'የላሎ ቡና ቡድን' },
      founder_slide3_role: { en: 'Sourcing, quality & operations', am: 'ግዥ፣ ጥራት እና ኦፕሬሽን' },
      founder_slide4_name: { en: 'At work', am: 'በስራ ላይ' },
      founder_slide4_role: { en: 'Q-grading and export prep, Addis Ababa', am: 'Q-ግሬዲንግ እና የወደ ውጭ መላክ ዝግጅት፣ አዲስ አበባ' },
      founder_quote: { en: 'Every bag we export carries the name of the farmer who grew it. That traceability isn\'t a feature — it\'s the whole point of Lalo Coffee.', am: 'የምንልከው እያንዳንዱ ከረጢት ያመረተውን ገበሬ ስም ይይዛል። ይህ ክትትል ባህሪ አይደለም — የላሎ ቡና ዋነኛ ዓላማ ነው።' },
      founder_name: { en: 'Mr. Tarikegn Degife', am: 'አቶ ታሪክኝ ደግፌ' },
      founder_role_tag: { en: 'FOUNDER & CEO', am: 'መስራች እና ዋና ስራ አስኪያጅ' },
      founder_based: { en: 'Based in Addis Ababa, Ethiopia', am: 'መሠረት አድርጎ የሚገኘው በአዲስ አበባ፣ ኢትዮጵያ' },
      founder_p1: { en: 'Mr. Tarikegn Degife founded Lalo Coffee in 2016 E.C. (2023/2024 G.C.) after a decade+ years working directly with smallholder farmers across Sidama, Yirgacheffe, and Guji. Having grown up close to Ethiopia\'s coffeelands, he started Lalo Coffee to close the gap between the farmers who grow exceptional Arabica and the roasters abroad who rarely learn their names.', am: 'አቶ ታሪክኝ ደግፌ ላሎ ቡናን የመሰረቱት በ2016 ዓ.ም. (2023/2024 እ.ኤ.አ.) ነው፣ ከዚያ በፊት ከአስር ዓመታት በላይ በሲዳማ፣ ይርጋጨፌ እና ጉጂ ከአነስተኛ ገበሬዎች ጋር በቀጥታ ሲሰሩ ቆይተዋል። በኢትዮጵያ ቡና ማምረቻ አካባቢዎች አቅራቢያ አድገው፣ ላሎ ቡናን የመሰረቱት ለላቀ አረቢካ ቡና በሚያመርቱ ገበሬዎችና ስማቸውን ብዙም በማያውቁ የውጭ ሮስተሮች መካከል ያለውን ርቀት ለመዝጋት ነው።' },
      founder_p2: { en: 'Today he leads a small, hands-on team that manages every step in-house — from cherry selection and wet/dry processing to Q-grading and export documentation — so that international buyers can trace every lot back to the washing station and region it came from.', am: 'ዛሬም እርሳቸው የሚመሩትን አነስተኛና የበሰለ ቡድን ይመራሉ — ከቼሪ ምርጫና እርጥብ/ደረቅ ሂደት እስከ Q-ግሬዲንግ እና የወደ ውጭ መላክ ሰነዶች ድረስ ሁሉንም እርምጃ በቤት ውስጥ የሚያስተዳድር። ይህም አለም አቀፍ ገዢዎች እያንዳንዱን ጭነት ወደ መጣበት ማጠቢያ ጣቢያና ክልል እንዲከታተሉ ያስችላል።' },
      founder_stat1_num: { en: 'Decade+', am: 'አስር ዓመታት+' },
      founder_stat1_label: { en: 'Years in coffee', am: 'በቡና ዘርፍ ያሳለፋቸው ዓመታት' },
      founder_stat2_num: { en: 'Q-Grader', am: 'Q-ግሬደር' },
      founder_stat2_label: { en: 'SCA certified', am: 'SCA የተረጋገጠ' },
      founder_stat3_num: { en: '12', am: '12' },
      founder_stat3_label: { en: 'Stations sourced', am: 'የሚገዛባቸው ጣቢያዎች' },
      founder_stat4_num: { en: '3', am: '3' },
      founder_stat4_label: { en: 'Regions covered', am: 'የተሸፈኑ ክልሎች' },
      founder_p3: { en: 'Behind him is the Lalo Coffee team — the agronomists, cuppers, and logistics staff who inspect every lot before it leaves Ethiopia. Their names and faces will appear here as the roster grows.', am: 'በኋላቸው የላሎ ቡና ቡድን አለ — እያንዳንዱን ጭነት ኢትዮጵያን ከመልቀቁ በፊት የሚመረምሩ አግሮኖሚስቶች፣ ኩፐሮች እና የሎጂስቲክስ ሰራተኞች። ቡድኑ እያደገ ሲሄድ ስማቸውና ፎቶግራፋቸው እዚህ ይታያል።' },
      founder_team_text: { en: '<b>The Lalo Coffee Team</b> — sourcing, quality &amp; export', am: '<b>የላሎ ቡና ቡድን</b> — ግዥ፣ ጥራት እና ወደ ውጭ መላክ' }
    };

    var currentLang = document.documentElement.getAttribute('lang') === 'am' ? 'am' : 'en';

    function tr(key, lang) {
      return translations[key] ? translations[key][lang] : '';
    }

    // ---- Event tracking (GA4 via gtag; only fires after analytics consent) ----
    // page_view is sent automatically by gtag 'config'; everything below is explicit.
    function track(name, params) {
      if (!window.laloConsent || !window.laloConsent.hasAnalytics()) return;
      var payload = params || {};
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, payload);
      } else if (window.dataLayer && typeof window.dataLayer.push === 'function') {
        payload.event = name;
        window.dataLayer.push(payload);
      }
    }

    function initTracking() {
      // Specific tracked interactions (phone / email / whatsapp / outbound / download)
      document.querySelectorAll('[data-track]').forEach(function (el) {
        el.addEventListener('click', function () {
          var kind = el.getAttribute('data-track');
          if (kind === 'phone') track('phone_click', { method: 'phone' });
          else if (kind === 'email') track('email_click', { method: 'email' });
          else if (kind === 'whatsapp') track('whatsapp_click', { url: el.href });
          else if (kind === 'download') track('download_click', { file_name: el.getAttribute('href') });
          else if (kind === 'outbound') track('outbound_click', { url: el.href });
        });
      });

      // Generic CTA clicks (buttons + hero links + form submit handled separately)
      document.querySelectorAll('.btn-primary, .btn-outline, .form-submit').forEach(function (el) {
        el.addEventListener('click', function () {
          if (el.closest('form')) return; // form submission tracked on success
          track('cta_click', {
            cta_text: (el.textContent || '').trim().slice(0, 60),
            cta_location: (el.closest('section') || document.body).id || 'header'
          });
        });
      });

      // Scroll depth (25/50/75/100 once per session)
      var sent = {};
      function scrollDepth() {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        var pct = Math.round((window.scrollY / max) * 100);
        [25, 50, 75, 100].forEach(function (t) {
          if (!sent[t] && pct >= t) {
            sent[t] = true;
            track('scroll_depth', { percent: t });
          }
        });
      }
      window.addEventListener('scroll', scrollDepth, { passive: true });
      scrollDepth();
    }

    function isDark() {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }

    function syncThemeLabel() {
      var label = document.getElementById('toggle-label');
      var icon = document.getElementById('toggle-icon');
      var toggle = document.getElementById('theme-toggle');
      if (!label || !icon) return;
      if (isDark()) {
        icon.textContent = '☀️';
        label.textContent = tr('toggle_light', currentLang);
      } else {
        icon.textContent = '🌙';
        label.textContent = tr('toggle_dark', currentLang);
      }
      if (toggle) toggle.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
    }

    function applyLang(lang) {
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var v = tr(el.getAttribute('data-i18n'), lang);
        if (v) el.innerHTML = v;
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        var v = tr(el.getAttribute('data-i18n-placeholder'), lang);
        if (v) el.placeholder = v;
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        var v = tr(el.getAttribute('data-i18n-aria'), lang);
        if (v) el.setAttribute('aria-label', v);
      });
      document.documentElement.setAttribute('lang', lang);
      var langToggle = document.getElementById('lang-toggle');
      if (langToggle) {
        langToggle.textContent = lang === 'en' ? 'አማ' : 'EN';
        langToggle.setAttribute('aria-pressed', lang === 'am' ? 'true' : 'false');
      }
      syncThemeLabel();
    }

    // ---- Theme + language toggles (persisted) ----
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('lalo-theme', next); } catch (e) {}
        syncThemeLabel();
      });
    }
    var langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', function () {
        currentLang = currentLang === 'en' ? 'am' : 'en';
        try { localStorage.setItem('lalo-lang', currentLang); } catch (e) {}
        applyLang(currentLang);
        if (liveRegion) liveRegion.textContent = currentLang === 'am' ? 'Amharic' : 'English';
      });
    }

    // ---- Mobile menu ----
    var menuToggle = document.getElementById('menu-toggle');
    var navLinks = document.getElementById('nav-links');
    function closeMenu() {
      if (!navLinks) return;
      navLinks.classList.remove('open');
      if (menuToggle) {
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', function () {
        var open = navLinks.classList.toggle('open');
        menuToggle.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      navLinks.addEventListener('click', function (e) {
        if (e.target.closest('a')) closeMenu();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 900) closeMenu();
      });
    }

    // ---- Scroll spy ----
    function scrollSpy() {
      var links = document.querySelectorAll('#nav-links a');
      if (!links.length) return;
      var current = 'top';
      links.forEach(function (a) {
        var id = a.getAttribute('href').replace('#', '');
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      links.forEach(function (a) {
        var active = a.getAttribute('href') === '#' + current;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', scrollSpy, { passive: true });
    scrollSpy();

    // ---- Fixed header background on scroll ----
    var siteHeader = document.getElementById('site-header');
    function updateHeader() {
      if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // ---- Why Lalo Coffee slideshow ----
    var slideshow = document.querySelector('.why-slideshow');
    var whySlideIdx = 0;
    var whyTimer = null;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function whyShow(i) {
      var slides = document.querySelectorAll('.why-slideshow .slide');
      var dots = document.querySelectorAll('.slide-dots .dot');
      if (!slides.length) return;
      if (slides[whySlideIdx]) slides[whySlideIdx].classList.remove('active');
      if (dots[whySlideIdx]) dots[whySlideIdx].classList.remove('active');
      whySlideIdx = i % slides.length;
      if (slides[whySlideIdx]) slides[whySlideIdx].classList.add('active');
      if (dots[whySlideIdx]) dots[whySlideIdx].classList.add('active');
    }
    function whyStart() {
      if (reducedMotion || whyTimer) return;
      whyTimer = setInterval(function () { whyShow(whySlideIdx + 1); }, 3800);
    }
    function whyStop() {
      if (whyTimer) { clearInterval(whyTimer); whyTimer = null; }
    }
    if (slideshow) {
      slideshow.addEventListener('mouseenter', whyStop);
      slideshow.addEventListener('mouseleave', whyStart);
      slideshow.addEventListener('focusin', whyStop);
      slideshow.addEventListener('focusout', whyStart);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) whyStop(); else whyStart();
      });
      whyStart();
    }

    // ---- Founder & Team slideshow ----
    var founderShow = document.querySelector('.founder-slideshow');
    var founderIdx = 0;
    var founderTimer = null;

    function founderGo(i) {
      var slides = document.querySelectorAll('.founder-slide');
      var dots = document.querySelectorAll('.founder-dot');
      if (!slides.length) return;
      var n = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === n); });
      dots.forEach(function (d, k) {
        d.classList.toggle('active', k === n);
        if (k === n) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
      founderIdx = n;
    }
    function founderStart() {
      if (reducedMotion || founderTimer) return;
      founderTimer = setInterval(function () { founderGo(founderIdx + 1); }, 5000);
    }
    function founderStop() {
      if (founderTimer) { clearInterval(founderTimer); founderTimer = null; }
    }
    if (founderShow) {
      var prevBtn = founderShow.querySelector('.founder-arrow-prev');
      var nextBtn = founderShow.querySelector('.founder-arrow-next');
      var founderDots = founderShow.querySelectorAll('.founder-dot');
      function founderManual() {
        founderStop();
        founderStart();
      }
      if (prevBtn) prevBtn.addEventListener('click', function () { founderGo(founderIdx - 1); founderManual(); });
      if (nextBtn) nextBtn.addEventListener('click', function () { founderGo(founderIdx + 1); founderManual(); });
      founderDots.forEach(function (d, k) {
        d.addEventListener('click', function () { founderGo(k); founderManual(); });
      });
      founderShow.addEventListener('mouseenter', founderStop);
      founderShow.addEventListener('mouseleave', founderStart);
      founderShow.addEventListener('focusin', founderStop);
      founderShow.addEventListener('focusout', founderStart);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) founderStop(); else founderStart();
      });
      founderStart();
    }

    // ---- Lazy background images ----
    function initLazyBackgrounds() {
      var els = document.querySelectorAll('[data-bg]');
      if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) {
          el.style.backgroundImage = 'url("' + el.getAttribute('data-bg') + '")';
        });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.backgroundImage = 'url("' + entry.target.getAttribute('data-bg') + '")';
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '300px 0px' });
      els.forEach(function (el) { io.observe(el); });
    }
    initLazyBackgrounds();

    // ---- Scroll reveal animations ----
    function initScrollReveal() {
      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -60px 0px' });
      document.querySelectorAll('.origin-card,.principle-card,.step-card,.doc-item,.section-head,.founder-bio,.form-card').forEach(function (el) {
        el.classList.add('reveal');
        io.observe(el);
      });
    }
    initScrollReveal();

    // ---- Why-slideshow dot click handlers ----
    function initWhyDots() {
      var dots = document.querySelectorAll('.slide-dots .dot');
      dots.forEach(function (dot, k) {
        dot.addEventListener('click', function () {
          whyShow(k);
          whyStop();
          whyStart();
        });
      });
    }
    if (slideshow) initWhyDots();

    // ---- Language toggle aria-live announcement ----
    var liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);

    // ---- Sample request form (FormSubmit.co AJAX + mailto fallback) ----
    var form = document.getElementById('sample-form');
    if (form) {
      var statusEl = document.getElementById('form-status');
      var submitBtn = form.querySelector('.form-submit');
      var FORM_URL = 'https://formsubmit.co/ajax/lalocoffee22@gmail.com';

      function setStatus(kind, key) {
        if (!statusEl) return;
        statusEl.classList.remove('success', 'error');
        statusEl.classList.add(kind);
        statusEl.textContent = tr(key, currentLang);
      }

      function mailtoFallback(company, emailVal, volumeText, messageText, subject) {
        var body = [
          'Company Name: ' + company,
          'Contact Email: ' + emailVal,
          'Volume Interest: ' + volumeText,
          'Message / Target Profile: ' + messageText
        ].join('\n');
        window.location.href = 'mailto:lalocoffee22@gmail.com?subject=' +
          encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var company = document.getElementById('f-company');
        var email = document.getElementById('f-email');
        var volume = document.getElementById('f-volume');
        var message = document.getElementById('f-message');
        var firstInvalid = null;

        function mark(input, errorId, valid, errorKey) {
          var row = input.closest('.form-row');
          var err = document.getElementById(errorId);
          if (row) row.classList.toggle('invalid', !valid);
          if (err) {
            err.textContent = tr(errorKey, currentLang);
            err.classList.toggle('visible', !valid);
          }
          if (!valid && !firstInvalid) firstInvalid = input;
          return valid;
        }

        var companyOk = mark(company, 'f-company-error', company.value.trim().length >= 2, 'form_error_company');
        var emailVal = email.value.trim();
        var emailOk = mark(email, 'f-email-error', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal), 'form_error_email');
        var volumeOk = mark(volume, null, volume.value !== '', 'form_required');

        if (!companyOk || !emailOk || !volumeOk) {
          setStatus('error', 'form_error_general');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var clean = function (s) {
          return String(s).replace(/[\r\n\u2028\u2029]+/g, ' ').trim().slice(0, 500);
        };
        var companyClean = clean(company.value);
        var volumeText = volume.selectedIndex >= 0 ? clean(volume.options[volume.selectedIndex].textContent) : '';
        var messageClean = clean(message.value || '(none)');
        var subject = 'Sample Request - ' + companyClean;

        // No fetch (very old browser): fall back to mailto directly.
        if (typeof window.fetch !== 'function') {
          setStatus('success', 'form_fallback');
          mailtoFallback(companyClean, emailVal, volumeText, messageClean, subject);
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        setStatus('success', 'form_sending');

        var payload = new URLSearchParams(new FormData(form));
        payload.delete('_honey');
        payload.set('_subject', subject);

        fetch(FORM_URL, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString()
        }).then(function (res) {
          if (!res.ok) throw new Error('FormSubmit HTTP ' + res.status);
          setStatus('success', 'form_success');
          track('generate_lead', { company: companyClean, form_name: 'sample_request' });
          form.reset();
        }).catch(function () {
          // Automatic send failed — open mailto so the lead is not lost.
          setStatus('success', 'form_fallback');
          mailtoFallback(companyClean, emailVal, volumeText, messageClean, subject);
        }).then(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
      });

      ['f-company', 'f-email'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', function () {
            var row = el.closest('.form-row');
            if (row) row.classList.remove('invalid');
            var err = document.getElementById(id === 'f-company' ? 'f-company-error' : 'f-email-error');
            if (err) err.classList.remove('visible');
            if (statusEl) statusEl.classList.remove('success', 'error');
          });
        }
      });
    }

    // ---- Back to top ----
    var toTop = document.getElementById('to-top');
    if (toTop) {
      var onScroll = function () {
        toTop.classList.toggle('visible', window.scrollY > 600);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }

    // ---- Initial state ----
    initTracking();
    applyLang(currentLang);
  });
})();
