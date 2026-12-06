/* BLACKIRON ARCHIVE — all content of the 11 source pages (read-only data; UI lives in js/apps/blackiron.js).
   Every text is { en, ko }. `en` = source English, `ko` = source Korean (outer parentheses removed). Nothing else is invented.
   src: 'WB-01' = WORLD BRIEF page 1, 'CH-02' = CHRONOLOGY page 2, 'FG-03' = FIELD GUIDE page 3.
   Shared facts live once in `facts` and are pulled in with { ref: 'id' }.
   To add content: append a section / row / event / infected / faction below. No UI code needs to change. */
window.WP_DATA = window.WP_DATA || {};
WP_DATA.blackiron = {
  meta: {
    brand: 'BLACKIRON',
    stamp: 'CONFIDENTIAL',
    sub: 'INTERNAL ARCHIVE',
    record: 'ARCHIVE RECORD · AS OF DECEMBER 2049',
    koSub: '내부 정보 기록 보관소',
    footer: 'INTERNAL USE ONLY',
  },

  // code: document id shown on screen (WB/CH/FG are the source codes; FR = faction records, which regroups WB pages 1, 3, 4, 5)
  menu: [
    { id: 'world', no: '01', en: 'WORLD BRIEF', ko: '세계 정세 및 바이러스', code: 'WB' },
    { id: 'chrono', no: '02', en: 'CHRONOLOGY', ko: '주요 사건 연대기', code: 'CH' },
    { id: 'infected', no: '03', en: 'INFECTED FIELD GUIDE', ko: '감염체 도감', code: 'FG' },
    { id: 'factions', no: '04', en: 'FACTION RECORDS', ko: '기업 및 주요 세력', code: 'FR' },
  ],


  // Korean display names for row labels (the English label stays in each row as `l`).
  labels: {
    'DATE': '일시', 'SITUATION': '상황', '2030S': '2030년대', '2040S': '2040년대',
    'HEADQUARTERS': '본사', 'FUNDING': '투자', 'COVER': '위장', 'GOAL': '목표', 'RESEARCH': '연구', 'SUBJECTS': '실험 대상',
    'TRANSMISSION': '감염 경로', 'TARGET': '공격 대상', 'LEAK + 3 MONTHS': '2049.06', 'LEAK + 6 MONTHS': '2049.09', // absolute dates (source: leak + 3 / + 6 months)
    'SEOUL CAPITAL AREA': '수도권', 'BUSAN': '부산', 'DAEGU': '대구', 'JEJU': '제주', 'GANGWON': '강원', 'DMZ': 'DMZ',
    'POWER · NETWORK': '전력·통신망', 'COMMUNICATIONS': '통신', 'SUPPLIES': '물자', 'MEDICINE': '의약품',
    'ORIGIN': '출신', 'STATUS': '현재 상태', 'CONTRACTS': '수주', 'UNIT': '편성', 'EQUIPMENT': '장비', 'ROLE': '역할',
    'STRENGTH': '잔류 인원', 'CURRENT ORDERS': '현재 임무', 'AUTHORIZATION': '승인',
    'STANCE': '성향', 'SIZE': '규모', 'BASE': '거점', 'FACILITIES': '시설', 'DEFENSE': '방어', 'NOTES': '특이사항',
    'ACTIVITIES': '활동', 'OBJECTIVE': '목표', 'ENCOUNTERS': '조우', 'NOTE': '비고',
    'TRACKING': '추적', 'LOST TARGET': '대상 상실 시', 'LIMITS': '한계', 'NEUTRALIZATION': '제압',
    'CLASS': '유형', 'BEHAVIOR': '행동 특성', 'THREAT': '위협 요소', 'WARNING SIGNS': '전조 증상', 'FIRST SEEN': '최초 등장',
  },

  // Text used by more than one document. Edit here once.
  facts: {
    gov90: { en: '90% of government functions paralyzed.', ko: '정부 기능 90% 마비.' },
    surv300: { en: 'Approx. 300 million survivors worldwide.', ko: '세계 생존 인구 약 3억 명.' },
  },

  /* ---------------- WORLD BRIEF (WB-01..03 = sections 01–10, WB-02 also 06–08) ---------------- */
  world: {
    code: 'WB',
    sections: [
      { id: 'status', title: 'CURRENT STATUS', ko: '현재 상황', rows: [
        { l: 'DATE', en: 'December 2049.', ko: '2049년 12월.', src: 'WB-01' },
        { l: 'SITUATION', en: 'Zombie apocalypse, approx. 9 months after the R-Hemovirus leak.', ko: 'R-Hemovirus 유출 약 9개월 후의 좀비 아포칼립스.', src: 'WB-01' },
      ] },
      { id: 'collapse', title: 'BACKGROUND OF COLLAPSE', ko: '붕괴 배경', rows: [
        { l: '2030S', hl: ['70%'], en: 'Food production fell by 70%.', ko: '식량 생산량 70% 감소.', src: 'WB-01' },
        { l: '2040S', en: 'Economic collapse and an intensifying bioweapons race.', ko: '경제 붕괴와 생물무기 경쟁 심화.', src: 'WB-01' },
      ] },
      { id: 'renaissance', title: 'PROJECT RENAISSANCE', ko: '', rows: [
        { l: 'GOAL', en: 'Develop soldiers immune to radiation and chemical agents.', ko: '방사능과 화학물질에 면역을 가진 병사 개발.', src: 'WB-01' },
        { l: 'RESEARCH', en: 'Nerve regeneration and immune system reconstruction.', ko: '신경재생과 면역체계 재구축 연구.', src: 'WB-01' },
        { l: 'SUBJECTS', hl: ['12명', '200여 명'], en: '12 special forces operators and about 200 unofficial test subjects.', ko: '특수부대원 12명과 비공식 실험 대상자 200여 명.', src: 'WB-01' },
      ] },
      { id: 'rhemo', title: 'R-HEMOVIRUS', ko: '', rows: [
        { l: 'TRANSMISSION', en: 'Spreads through blood.', ko: '혈액을 통해 전파.', src: 'WB-01' },
        { l: 'TARGET', en: 'Attacks the brainstem and spinal cord.', ko: '뇌간과 척수를 공격.', src: 'WB-02' },
        { l: 'PROGRESSION', ko_l: '감염 진행 과정', src: 'WB-02', steps: [
          { t: '6–12 H', en: 'Fever and seizures.', ko: '발열·경련.' },
          { t: '12–24 H', en: 'Brain death.', ko: '뇌사.' },
          { t: '24–48 H', en: 'Reactivation.', ko: '재활성화.' },
        ] },
      ] },
      { id: 'global', title: 'GLOBAL SITUATION', ko: '세계 정세', rows: [
        { l: 'LEAK + 3 MONTHS', ref: 'gov90', hl: ['90%'], src: 'WB-02' },
        { l: 'LEAK + 6 MONTHS', ref: 'surv300', hl: ['약 3억 명'], src: 'WB-02' },
      ] },
      { id: 'korea', title: 'SOUTH KOREA', ko: '한국의 지역별 현황', regions: true, rows: [
        { l: 'SEOUL CAPITAL AREA', hl: ['1% 미만'], en: 'Survival rate below 1%.', ko: '수도권 생존율 1% 미만.', src: 'WB-02' },
        { l: 'BUSAN', en: 'Escape failed.', ko: '부산 탈출 실패.', src: 'WB-02' },
        { l: 'DAEGU', en: 'Dead zone.', ko: '대구는 데드존.', src: 'WB-02' },
        { l: 'JEJU', en: 'Fallen.', ko: '제주 함락.', src: 'WB-02' },
        { l: 'GANGWON', en: 'Survivors living in scattered groups across the mountains.', ko: '강원 산악 지역에 생존자들이 분산하여 생존.', src: 'WB-02' },
        { l: 'DMZ', en: 'Landmine hazard.', ko: 'DMZ 지뢰 위험.', src: 'WB-02' },
      ] },
      { id: 'living', title: 'LIVING CONDITIONS', ko: '생활 환경', rows: [
        { l: 'POWER · NETWORK', en: 'Power outages; internet down.', ko: '정전과 인터넷 마비.', src: 'WB-02' },
        { l: 'COMMUNICATIONS', en: 'Renewable power, radio, and satellite communications are available only on a limited or intermittent basis.', ko: '재생전력·무전·위성통신은 제한적 또는 간헐적으로 이용 가능.', src: 'WB-02' },
        { l: 'SUPPLIES', en: 'Survival depends on rainwater, canned food, and hunting.', ko: '빗물·통조림·사냥에 의존.', src: 'WB-03' },
        { l: 'MEDICINE', en: 'Medical supplies are scarce.', ko: '의약품 부족.', src: 'WB-03' },
      ] },
    ],
  },

  /* ---------------- CHRONOLOGY (CH-01..03) ----------------
     All dates are absolute. Source dates: 2049.03.15, 2049.10, 2049.12. Author-set (after the source, `was` = original label): 2049.03 하순, 04 초순/중순/하순, 05 초순, 06, 09. */
  chrono: {
    code: 'CH',
    events: [
      { id: 'hq-failure', date: { en: '2049.03.15' }, title: 'HQ CONTAINMENT FAILURE', koTitle: '브뤼셀 본사 격리 실패', src: 'CH-01', items: [
        { en: 'Containment failed at the Brussels headquarters.', ko: '브뤼셀 본사 격리 실패.' },
        { en: "After LUVIOGEN's cover-up and manipulated quarantine, the virus spread worldwide.", ko: 'LUVIOGEN의 은폐와 검역 조작을 거쳐 바이러스가 세계로 확산됨.' },
      ] },
      { id: 'recall', date: { en: '2049.03 LATE', ko: '2049.03 하순', was: 'BEFORE THE OUTBREAK IN KOREA / 한국 발병 이전' }, title: 'RECORDS RECALL ORDER', koTitle: '기록 회수 명령', src: 'CH-01', items: [
        { en: 'HQ ordered all branches to send out their experiment and virus records.', ko: '본사는 전 지사에 실험·바이러스 기록 반출을 명령함.' },
        { en: 'Purpose: recovery and destruction of the records.', ko: '목적은 기록 회수와 폐기.' },
        { en: 'Branches that could be reached sent their records; the Korea Branch withheld its own.', ko: '연락이 닿은 지사는 기록을 송부했으나 한국지사는 보류함.' },
      ] },
      // added by the author (not in the 11 source pages): the Korean outbreak itself, between the recall order and the break-away
      { id: 'kr-outbreak', date: { en: '2049.04 EARLY', ko: '2049.04 초순' }, title: 'OUTBREAK IN KOREA', koTitle: '한국 내 바이러스 확산', src: '(author)', items: [
        { en: 'The virus spread within Korea.', ko: '한국 내에서 바이러스가 확산됨.' },
      ] },
      { id: 'breakaway', date: { en: '2049.04 MID', ko: '2049.04 중순', was: 'AFTER THE OUTBREAK IN KOREA / 한국 발병 이후' }, title: 'KOREA BRANCH BREAKS AWAY', koTitle: '한국지사의 독립', src: 'CH-01', items: [
        { en: 'The Korea Branch refused HQ orders and went independent.', ko: '한국지사는 본사 명령을 거부하고 독립함.' },
        { en: 'An encrypted external SSD holds human experimentation records, HQ directive records, and infected-control data not yet transmitted.', ko: '암호화 외장 SSD에는 인체실험 기록, 본사 지시 기록, 아직 전송하지 않은 감염체 통제 자료가 담겨 있음.' },
        { en: 'The branch intends to use it as a bargaining chip with the government.', ko: '한국지사는 이를 대정부 협상 카드로 사용하려 함.' },
        { en: 'It plans to offer the data and cooperation on cure research in exchange for personal protection and reduced punishment.', ko: '자료 제공과 치료제 연구 협조를 대가로 신변 보호와 처벌 감경을 요구할 계획.' },
      ] },
      { id: 'deployment', date: { en: '2049.04 LATE', ko: '2049.04 하순', was: '— (undated in source)' }, title: 'BLACKPACK DEPLOYMENT', koTitle: 'BLACKPACK 파견', src: 'CH-01', items: [
        { en: 'To avoid leaving an official record, LUVIOGEN HQ commissioned BLACKIRON to covertly recover the SSD.', ko: 'LUVIOGEN 본사는 공식 기록을 남기지 않기 위해 BLACKIRON에 SSD 비밀 회수를 의뢰함.' },
        { en: 'BLACKPACK was deployed to South Korea under arms.', ko: 'BLACKPACK이 한국에 무장 파견됨.' },
      ] },
      { id: 'secured', date: { en: '2049.05 EARLY', ko: '2049.05 초순', was: '— (undated in source)' }, title: 'SSD SECURED · STRANDED', koTitle: 'SSD 확보 및 고립', src: 'CH-02', items: [
        { en: 'BLACKPACK engaged the infected at the Korea Branch facility and secured the SSD.', ko: 'BLACKPACK은 한국지사 시설에서 감염체와 교전한 뒤 SSD를 확보함.' },
        { en: 'The collapse of the extraction network left the team stranded in Korea.', ko: '철수망 붕괴로 한국에 고립됨.' },
        { en: 'Until around September, the team concealed the SSD and carried out intermittent orders.', ko: '이후 약 9월까지 SSD를 은닉하고 간헐적인 지시를 수행함.' },
      ] },
      { id: 'leak3', date: { en: '2049.06', ko: '2049.06', was: 'LEAK + 3 MONTHS / 유출 3개월 후' }, title: 'GOVERNMENT PARALYSIS · BRUTE', koTitle: '정부 기능 마비 · 브루트 등장', src: 'CH-02', items: [
        { ref: 'gov90' },
        { en: 'First appearance of the Brute.', ko: '브루트 최초 등장.' },
      ] },
      { id: 'leak6', date: { en: '2049.09', ko: '2049.09', was: 'LEAK + 6 MONTHS / 유출 6개월 후' }, title: '300 MILLION SURVIVORS · STALKER', koTitle: '생존 인구 3억 명 · 스토커 등장', src: 'CH-02', items: [
        { ref: 'surv300' },
        { en: 'First appearance of the Stalker.', ko: '스토커 최초 등장.' },
      ] },
      { id: 'comms', date: { en: '2049.10' }, title: 'COMMUNICATIONS LOST', koTitle: '통신 두절', src: 'CH-02', items: [
        { en: "BLACKIRON command's final order: hold current position and await extraction support.", ko: 'BLACKIRON 지휘부의 최종 지시는 현 위치 사수와 철수 지원 대기.' },
        { en: 'Communications were lost afterward.', ko: '이후 교신이 두절됨.' },
        { en: 'Harker concluded they had been abandoned and chose to extract on his own.', ko: '웨이드는 버림받았다고 판단하고 자력 철수를 선택함.' },
        { en: 'Morgan kept to orders while preparing an alternative means of extraction.', ko: '카이는 명령을 유지하면서 대체 철수 수단을 준비함.' },
      ] },
      { id: 'departure', date: { en: '2049.10' }, title: "HARKER'S DEPARTURE", koTitle: '웨이드 하커의 이탈', src: 'CH-03', items: [
        { en: 'Harker and Kurosaki secured an extraction vehicle on the outskirts and loaded the SSD and supplies.', ko: '웨이드와 레이지가 외곽의 철수 차량을 확보하고 SSD와 보급품을 적재함.' },
        { en: 'Harker cut off the radio and proposed that Kurosaki leave with him.', ko: '웨이드는 무전을 차단하고 레이지에게 동반 이탈을 제안함.' },
        { en: 'When Kurosaki demanded he return and tried to stop him, Harker shot him in the arm and took the vehicle.', ko: '레이지가 복귀를 요구하며 제지하자, 웨이드는 레이지의 팔에 발포하고 차량을 탈취함.' },
      ] },
      { id: 'present', date: { en: '2049.12 — PRESENT', ko: '2049.12 — 현재' }, title: 'CURRENT SITUATION', koTitle: '현재 상황', src: 'CH-03', items: [
        { en: 'Harker has been on the run alone for about two months.', ko: '웨이드는 단독 도주 약 2개월째.' },
        { en: 'The stolen SSD is hidden inside a modified cargo truck.', ko: '탈취한 SSD는 개조한 화물차 내부에 은닉되어 있음.' },
        { en: 'BLACKPACK and the LUVIOGEN Korea Branch are each pursuing Harker to recover the SSD.', ko: 'BLACKPACK과 LUVIOGEN 한국지사가 각각 SSD 회수를 위해 웨이드를 추적함.' },
        { en: 'Kurosaki has recovered from the gunshot wound to his arm.', ko: '레이지는 팔의 총상에서 회복한 상태.' },
      ] },
    ],
  },

  /* ---------------- INFECTED FIELD GUIDE (FG-01..03) ----------------
     img: '' → add a path (e.g. 'assets/images/infected/runner.webp') and it appears on the detail page. */
  infected: {
    code: 'FG',
    common: { title: 'COMMON TRAITS', rows: [
      { l: 'TRACKING', en: 'Track prey by sight, hearing, and smell.', ko: '시각·청각·후각으로 먹이를 추적.', src: 'FG-01' },
      { l: 'LOST TARGET', en: 'When a target is lost, they search the last point of detection.', ko: '대상을 놓치면 마지막 감지 지점을 수색.', src: 'FG-01' },
      { l: 'LIMITS', en: 'Cannot use language or tools.', ko: '언어와 도구 사용 불가.', src: 'FG-01' },
      { l: 'NEUTRALIZATION', en: 'Stop when the brainstem is destroyed.', ko: '뇌간 파괴 시 정지.', src: 'FG-01' },
    ] },
    list: [
      { id: 'runner', no: '01', en: 'RUNNER', ko: '러너', img: '', rows: [
        { l: 'CLASS', en: 'Sprinter.', ko: '질주형.', src: 'FG-01' },
        { l: 'BEHAVIOR', en: 'Charges in response to movement and sound.', ko: '움직임과 소리에 반응하여 돌진.', src: 'FG-01' },
        { l: 'BEHAVIOR', en: 'When its path is blocked, it repeatedly collides with the same spot.', ko: '진로가 막히면 같은 곳에 반복 충돌.', src: 'FG-01' },
      ] },
      { id: 'brute', no: '02', en: 'BRUTE', ko: '브루트', img: '', rows: [
        { l: 'CLASS', en: 'Brute force.', ko: '괴력형.', src: 'FG-01' },
        { l: 'BEHAVIOR', en: 'Slower than a Runner.', ko: '러너보다 느림.', src: 'FG-01' },
        { l: 'THREAT', en: 'Greater destructive power; breaks through doors and thin walls to get in.', ko: '파괴력이 강하며, 문과 얇은 벽을 부수고 침입.', src: 'FG-01' },
        { l: 'FIRST SEEN', en: '3 months after the leak.', ko: '2049.06 최초 등장.', src: 'FG-01' },
      ] },
      { id: 'stalker', no: '03', en: 'STALKER', ko: '스토커', img: '', rows: [
        { l: 'CLASS', en: 'Ambusher.', ko: '매복형.', src: 'FG-02' },
        { l: 'BEHAVIOR', en: 'Tracks covertly in small numbers.', ko: '소수가 은밀히 추적.', src: 'FG-02' },
        { l: 'THREAT', en: 'Uses cover and climbing to launch surprise attacks.', ko: '엄폐와 등반을 이용하여 기습.', src: 'FG-02' },
        { l: 'FIRST SEEN', en: '6 months after the leak.', ko: '2049.09 최초 등장.', src: 'FG-02' },
      ] },
      { id: 'queen', no: '04', en: 'QUEEN', ko: '퀸', img: '', rows: [
        { l: 'CLASS', en: 'Horde caller.', ko: '무리 유도형.', src: 'FG-02' },
        { l: 'BEHAVIOR', en: 'Gathers nearby infected with cries and scent.', ko: '울음과 냄새로 주변 개체를 집결시킴.', src: 'FG-02' },
        { l: 'THREAT', en: 'Induces pincer attacks and group retreats.', ko: '협공과 동반 후퇴를 유도.', src: 'FG-02' },
      ] },
      { id: 'spitter', no: '05', en: 'SPITTER', ko: '스피터', img: '', rows: [
        { l: 'CLASS', en: 'Ranged.', ko: '원거리형.', src: 'FG-02' },
        { l: 'THREAT', en: 'Sprays acidic fluid.', ko: '산성액 분사.', src: 'FG-02' },
        { l: 'WARNING SIGNS', en: 'Swelling of the throat and a wet cough before an attack.', ko: '목 팽창과 젖은 기침이 공격 전조.', src: 'FG-02' },
      ] },
      { id: 'burrower', no: '06', en: 'BURROWER', ko: '버로워', img: '', rows: [
        { l: 'CLASS', en: 'Digger.', ko: '굴착형.', src: 'FG-03' },
        { l: 'BEHAVIOR', en: 'Tracks by scent and vibration.', ko: '냄새와 진동을 따라 추적.', src: 'FG-03' },
        { l: 'THREAT', en: 'Gets in under fences or through drainage channels.', ko: '울타리 밑이나 배수로를 통해 침입.', src: 'FG-03' },
        { l: 'WARNING SIGNS', en: 'Mounds of dirt and scraping sounds beneath the floor.', ko: '흙더미와 바닥 아래의 긁는 소리.', src: 'FG-03' },
      ] },
    ],
  },

  /* ---------------- LOCAL FACTIONS (WB-04..05, section 11) ----------------
     tone: 'friendly' | 'hostile' where the source gives a STANCE (display colour only) */
  factions: {
    code: 'WB',
    list: [
      { id: 'luviogen-hq', en: 'LUVIOGEN', ko: 'LUVIOGEN 본사', rows: [
        { l: 'HEADQUARTERS', en: 'Seven-level underground headquarters on the outskirts of Brussels, Belgium.', ko: '벨기에 브뤼셀 외곽, 지하 7층 규모의 본사.', src: 'WB-01' },
        { l: 'FUNDING', en: 'Investment from the United States, China, and the EU.', ko: '미국·중국·EU의 투자.', src: 'WB-01' },
        { l: 'COVER', en: 'Conducted biochemical weapons research under the guise of a medical company.', ko: '의료기업으로 위장하여 생화학무기 연구 수행.', src: 'WB-01' },
      ] },
      { id: 'blackiron', en: 'BLACKIRON', ko: '', rows: [
        { l: 'ORIGIN', en: 'Multinational PMC that began as a subsidiary of a U.S. defense contractor.', ko: '미국 방산기업의 자회사에서 출발한 다국적 PMC.', src: 'WB-03' },
        { l: 'STATUS', en: 'Remaining command and field teams have been dispersed since the collapse.', ko: '붕괴 이후 잔존 지휘부와 현장팀이 분산됨.', src: 'WB-03' },
        { l: 'CONTRACTS', en: 'Takes on unofficial high-risk missions for states and corporations.', ko: '국가와 기업의 비공식 고위험 임무를 수주.', src: 'WB-03' },
      ] },
      { id: 'blackpack', en: 'BLACKPACK', ko: '', rows: [
        { l: 'UNIT', hl: ['6인'], en: 'Six-person BLACKIRON team deployed to South Korea.', ko: '한국에 파견된 BLACKIRON 소속 6인 팀.', src: 'WB-03' },
        { l: 'EQUIPMENT', en: 'Drones, night vision, body armor, automatic weapons, and biochemical detectors.', ko: '드론·야간투시·방탄장비·자동화기·생화학감지기 운용.', src: 'WB-03' },
        { l: 'ROLE', en: 'All members are elite field combatants who share entry, search, and engagement duties.', ko: '전원 정예 현장 전투원으로 진입·수색·교전을 분담.', src: 'WB-03' },
        { l: 'STRENGTH', hl: ['5명'], en: "Five members remain after Wade Harker's departure.", ko: '웨이드 이탈 후 잔류 인원은 5명.', src: 'WB-03' },
        { l: 'CURRENT ORDERS', en: 'Kai Morgan is tracking Harker, with SSD recovery as the top priority.', ko: '현재 카이는 웨이드를 추적하며 SSD 회수를 최우선으로 함.', src: 'WB-03' },
        { l: 'AUTHORIZATION', en: 'Lethal force is authorized if Harker resists.', ko: '웨이드가 저항할 경우 사살 허가가 내려진 상태.', src: 'WB-03' },
      ] },
      { id: 'eunha', en: 'EUNHA ELEMENTARY SCHOOL', ko: '은하초등학교', tone: 'friendly', rows: [
        { l: 'STANCE', en: 'Friendly.', ko: '우호 세력.', src: 'WB-04' },
        { l: 'SIZE', hl: ['약 40~60명'], en: 'Approx. 40–60 survivors.', ko: '약 40~60명 생존.', src: 'WB-04' },
        { l: 'BASE', en: 'Abandoned school.', ko: '폐교.', src: 'WB-04' },
        { l: 'FACILITIES', en: 'Living quarters, dining hall, vegetable garden, and a double fence.', ko: '숙소·식당·텃밭·이중 울타리 보유.', src: 'WB-04' },
        { l: 'DEFENSE', en: 'Approx. 6–10 guards armed with bows and melee weapons.', ko: '경비 약 6~10명, 활과 근접무기 사용.', src: 'WB-04' },
        { l: 'NOTES', en: 'Has food but lacks firepower.', ko: '식량은 보유하지만 화력이 부족함.', src: 'WB-04' },
      ] },
      { id: 'carnival', en: 'CARNIVAL', ko: '카니발', tone: 'hostile', rows: [
        { l: 'STANCE', en: 'Hostile cartel and fanatical cult.', ko: '적대 카르텔이자 광신 집단.', src: 'WB-04' },
        { l: 'SIZE', hl: ['간부 7명'], en: '7 leaders and dozens of followers.', ko: '간부 7명과 추종자 수십 명.', src: 'WB-04' },
        { l: 'ACTIVITIES', en: 'Mutation worship, black-market corpse trade, and experiments on living subjects.', ko: '변이 숭배·시체 암거래·생체실험.', src: 'WB-04' },
      ] },
      { id: 'luviogen-kr', en: 'LUVIOGEN KOREA BRANCH', ko: 'LUVIOGEN 한국지사', rows: [
        { l: 'SIZE', hl: ['약 35명'], en: 'Approx. 35 personnel.', ko: '인원 약 35명.', src: 'WB-05' },
        { l: 'BASE', en: 'Underground mountain facility disguised as an abandoned hospital.', ko: '폐병원으로 위장한 산악 지하 시설.', src: 'WB-05' },
        { l: 'ACTIVITIES', en: 'Continues research on mutation, regeneration, and control of the infected, including human experimentation.', ko: '변이·재생·감염체 통제 연구와 인체실험 지속.', src: 'WB-05' },
        { l: 'OBJECTIVE', en: 'Pursuing Harker to recover the SSD.', ko: 'SSD 회수를 위해 웨이드 추적.', src: 'WB-05' },
      ] },
      { id: 'others', en: 'OTHER SURVIVORS', ko: '기타 생존자', rows: [
        { l: 'SIZE', en: 'Individuals or small groups.', ko: '개인 또는 소규모 무리로 활동.', src: 'WB-05' },
        { l: 'ENCOUNTERS', en: 'Rescue, support, trade, conflict, or raiding, depending on the situation.', ko: '상황에 따라 구조·지원·거래·충돌·약탈 발생.', src: 'WB-05' },
        { l: 'NOTE', en: 'Relations between factions rest less on fixed alliances than on mutual wariness and cooperation out of necessity.', ko: '세력 간 관계는 고정적인 동맹보다 상호 경계와 필요에 따른 협력이 중심.', src: 'WB-05' },
      ] },
    ],
  },
};
