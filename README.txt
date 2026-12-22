SCSI Lab 홈페이지 1차 시안

시안 열기
ZIP 파일의 압축을 모두 푼 뒤 scsi-lab-draft 폴더의 index.html을 브라우저에서 엽니다.
홈에서는 최신 소식, 최근 논문, 협력 기관을 볼 수 있습니다. 상단의 Explore research를 누르면 네 분야의 카드가 있는 Research 페이지가 열립니다.

GitHub 공동 작업
처음 한 번 공용 저장소를 복제합니다.
  git clone https://github.com/scsilab/scsilab.github.io.git
  cd scsilab.github.io

작업을 시작할 때 main의 최신 변경 사항을 받습니다.
  git switch main
  git pull --ff-only
예를 들어 People 페이지를 수정할 때는 people.html을 편집하고 브라우저에서 확인한 뒤 다음 명령으로 반영합니다.
  git add people.html
  git commit -m "Update People page"
  git push origin main
GitHub Pages 배포 소스를 main 브랜치의 /(root)로 설정하면 main에 반영된 파일이 https://scsilab.github.io/ 에 자동 배포됩니다.

내용 수정
• index.html에서 표지, 연구실 소개, 협력 기관, 최신 소식과 논문을 수정합니다.
• Collaborators는 기존 홈페이지에 실린 20개 로고를 원래 순서대로 배치했습니다. collaborator-grid에서 각 이미지 파일 경로와 기관명이 적힌 alt를 수정합니다. 로고 파일은 assets/images/collaborators에 있습니다.
• research.html, people.html, publications.html, news.html에서 각 메뉴의 본문을 수정합니다. 홈과 상세 페이지에 함께 나오는 제목은 두 곳에서 맞춰 주세요.
• Join Us의 상시 모집 안내와 연락처는 join-us.html에서 수정합니다. 주소나 전화번호를 바꾸면 각 페이지 하단의 Contact 정보도 함께 수정해 주세요.
• News의 Events는 news.html에서 최신순으로 정렬합니다. 카드의 날짜·제목·대표 사진을 수정하고, 연결된 events 폴더의 HTML에서 원문과 사진 순서를 편집합니다. 행사 사진과 목록용 축소 이미지는 assets/images/events에 있습니다.
• 기존 홈페이지의 행사 주소를 유지하려면 각 카드의 data-legacy-url 값을 보존하세요.
• Media 보도 목록은 news-media.html의 media-list에서 수정합니다. 새 기사를 목록 맨 위에 추가하면 대괄호 번호가 전체 건수부터 자동으로 매겨집니다. 링크 문구는 기사 제목, href는 원문 주소입니다. 연구실이 보관한 기사 PDF는 news/media에 있습니다.
• Publications는 백업에 공개된 학술지·학술대회·특허 목록을 연도별로 담고 있습니다. publications.html의 해당 연도 pub-year 안에 pub-row 항목을 추가하거나 수정합니다. 제목, 저자, 출처는 각각 h3, pub-authors, pub-venue에 있습니다. 영문 저자명은 출판된 순서대로 성과 이니셜을 쓰고, 한국어 저자명은 원자료 표기를 따릅니다. 저자 중 허준 교수는 strong으로 강조합니다. pub-venue의 cite에 학술지·논문집·학회명을 두고, 저널은 권(호), 학회는 개최지를 이어 적습니다. 학술지의 쪽수 범위는 2503–2521, 논문번호는 Article 105055처럼 적습니다. 학회 논문집의 쪽수 범위에는 pp.를 붙입니다. 마지막에 발행연도를 적습니다. 연도 분류는 정식 발행연도를 따릅니다.
• 국제 학술지와 국제 학술대회 논문은 제목에 DOI 링크를 겁니다. DOI를 확인하기 어려우면 해당 논문의 개별 서지 페이지나 학회 원문으로 연결합니다. 국내 논문도 확인된 DOI 또는 해당 논문의 개별 학술 서지 페이지를 제목에 연결합니다. 개별 문헌의 출처가 확인되지 않은 제목은 일반 텍스트로 표시합니다.
• 저자의 확인된 한글·영문 이름은 assets/publication-authors.js에 한 번 등록합니다. 예를 들어 jiwan-hong의 표기는 "홍, 지완"과 "Hong, Jiwan"입니다. 각 문헌의 pub-authors에 data-author-ids="jiwan-hong joon-heo"처럼 해당 저자 ID를 공백으로 구분해 넣으면 통합 검색과 Author 필터가 같은 이름 정보를 사용합니다. 화면에는 원자료의 저자 표기를 유지합니다.
• 약칭이나 동명이인은 해당 문헌의 원문·학회 자료 등으로 확인한 경우에만 실명 ID를 붙입니다. 이니셜만 확인된 저자는 원래 표기로 검색됩니다. 한 문헌에서만 확인된 표기를 성과 이름으로 나누어 검색하려면 그 pub-authors에 data-author-spelling="박, 건우"처럼 적습니다. 다른 문헌으로 이 표기가 확장되지는 않습니다.
• 제목 링크가 DOI 주소이면 자동으로 검색되며, 다른 서지 페이지로 연결하는 경우에는 해당 pub-row에 확인된 DOI를 data-doi="10.…/…"로 적습니다.
• 특허는 출원연도로 분류합니다. 제목은 개별 공보로 연결하고 발명자, 출원번호·출원일, 공보번호·공개일을 표기합니다. A는 공개출원공보, B1은 등록공보입니다.
• 새 연도는 pub-year 섹션을 복사해 data-year와 연도 제목 및 연결된 id를 함께 수정합니다. 각 항목에는 고유한 id와 기존 항목과 같은 형식의 data-type을 지정합니다. 검색 및 필터의 건수와 연도 선택지는 항목을 기준으로 갱신됩니다.
• 홈의 최근 논문을 바꾸려면 index.html의 Recent publications에서 제목과 publications.html#항목ID 링크도 함께 바꿉니다.
• People 명단은 2026년 12월 3일 백업의 공개 구성원 페이지를 기준으로 작성했습니다. people.html의 person-card에서 사진과 이름을, 바로 아래 template에서 역할과 소개를 수정합니다. 사진 파일은 assets/images/people에 있습니다.
• Faculty는 확대 카드입니다. 교수 사진은 assets/images/people/joon-heo.webp, 이름·소속·연구 분야·교수실 연락처는 people.html의 faculty-info에 있습니다. 연락처를 변경할 때는 같은 페이지의 profile-001도 함께 수정합니다. 교수실 번호는 02-2123-5797, Join Us의 연구실 대표 번호는 02-2123-7479입니다.
• 교수 카드의 View full faculty profile 링크는 faculty.html을 엽니다. 교수의 경력·학력·수상 이력을 수정할 때는 이 페이지와 people.html의 profile-001을 함께 갱신합니다.
• 구성원을 추가할 때는 해당 그룹의 li 요소를 복사합니다. 카드의 data-profile 값과 연결된 template의 id를 서로 같은 새 값으로 지정해 주세요.
• 홈 표지는 연구실 이름을 고정하고 6초마다 양쪽 그림을 함께 넘깁니다. 첫 화면에는 Geo AI의 항공영상 객체 탐지 결과와 Physical AI의 RESMOS 시뮬레이션을 표시합니다. 두 번째 화면에는 Mapping Science의 건물 복원 과정과 Spatial Data Science의 인천 거리 원본 및 분석 결과를 표시합니다.
• index.html의 hero-left와 hero-right에서 같은 순서의 링크가 한 쌍입니다. 각 링크는 해당 연구의 상세 페이지를 엽니다. 첫 화면 그림을 바꾸면 head의 preload 경로도 수정합니다. 자동 전환 간격은 assets/home-hero.js의 interval(밀리초)에서, 그림 크기와 배치는 assets/site.css에서 조정합니다.
• 그림에 마우스를 올리면 자동 전환이 잠시 멈춥니다. 터치 화면에서 좌우로 밀거나 표지에 키보드 초점이 있을 때 좌우 방향키로 넘길 수 있습니다. Tab 키로 재생 버튼에 초점을 맞추면 버튼이 나타납니다. 기기에서 동작 줄이기를 설정하면 자동 전환이 꺼진 상태로 시작합니다.
• 홈의 Latest news는 index.html의 news-entry에 행사 사진, 날짜, 제목, 상세 페이지 링크를 함께 넣습니다. 새 소식을 추가할 때 news.html의 행사 정보와 일치하는지 확인합니다.
• Research 목록은 research.html에서 수정합니다. Physical AI에는 시뮬레이션과 실제 로봇 실험의 장면 및 RGB·깊이 영상, Geo AI에는 토지피복 분류의 원본과 예측 패널, Mapping Science에는 건물 3D 복원 단계, Spatial Data Science에는 거리 영상 분할 결과를 표시합니다. 거리 영상의 논문 출처와 라이선스는 research/spatial-data-science.html의 그림 아래에 있습니다.
• 연구 카드는 각 상세 페이지의 이미지 파일을 공유합니다. Physical AI 카드는 Sim-to-Real 영상의 정지 화면 assets/media/physical-ai/go2-simulation.jpg와 go2-real-world.jpg에서 로봇과 센서 입력을 각각 잘라 보여 줍니다. 그림의 일부만 표시할 때 SVG의 viewBox에 원본 픽셀 기준으로 왼쪽 위치, 위쪽 위치, 너비, 높이를 차례로 지정합니다. 원본 교체 시 image의 실제 크기와 카드 이미지의 aria-label 또는 img의 alt를 확인합니다.
• Geo AI의 네 연구 주제는 research/geo-ai.html, 전용 스타일은 assets/geo-ai.css, 영상 미리보기와 슬라이드 전환은 assets/geo-ai-preview.js, 그림과 영상은 assets/media/geo-ai에서 수정합니다. Research 목록의 Geo AI 카드 문구는 research.html에서 수정합니다.
• Mapping Science와 Spatial Data Science의 원문과 캡션은 각각 research/mapping-science.html, research/spatial-data-science.html에서 수정합니다. 두 페이지의 도표는 assets/images/mapping-science와 assets/images/spatial-data-science에, 원본 패널은 assets/images/research-panels에 있습니다. Geo AI와 두 페이지는 연구 목표 번호, 주제와 소제목, 도표, Research summary 순서를 공유합니다. 도표 확대는 assets/research-diagrams.js와 assets/research-diagrams.css에서 관리합니다.
• research/physical-ai.html에서 세 연구 주제를 수정합니다. learning-clips에는 센서 입력을 함께 보여 주는 시뮬레이션 4개가 있습니다. assets/media/physical-ai에서 각 GIF, 정지 화면용 JPG, 원본 재생용 MP4의 파일 이름을 맞추고 srcset, src, href, 대체 설명과 센서 이름을 확인합니다.
• Sim-to-Real은 assets/media/physical-ai의 go2-simulation.mp4와 go2-real-world.mp4를 따로 재생합니다. 각 영상의 정지 화면은 같은 이름의 JPG입니다. 시뮬레이션은 위에서부터 NavOL_Go2_RESMOS와 NavOL_Go2_RESMOS2, 실험은 장애물 회피와 복도 주행 순입니다. 각 쌍에서 짧은 영상이 먼저 반복됩니다. 전용 스타일과 재생 제어는 assets/physical-ai.css와 assets/physical-ai.js에서 수정합니다.
• 같은 이름으로 이미지 파일을 교체할 수 있습니다. 형식이나 이름을 바꾸면 해당 HTML의 img 요소에서 src와 대체 설명인 alt도 수정해 주세요.
• 방문 통계는 assets/site.js에서 연구실 전용 GA4 웹 스트림(G-NRW3P0HHJW)으로 연결합니다. 공개 주소 https://scsilab.github.io 에서만 기본 Google 태그가 동작하며, 방문자와 페이지 조회는 GA4 보고서에서 확인합니다. 향상된 측정 항목은 해당 웹 스트림에서 관리합니다.
• 기본 배색은 네이비 헤더(#102650), 코발트 블루 링크(#2353b6), 옅은 블루 배경(#edf2fa)입니다. 공통 색상과 글꼴은 assets/site.css 상단의 :root에서, 메뉴 동작은 assets/site.js에서 수정합니다.
• 홈 표지는 800px 이하에서 연구실 이름 아래에 두 그림을 나란히 표시합니다. Research 카드는 750px 이하에서 그림을 설명 위에 표시합니다.

이전 홈 표지 제작 프롬프트 (현재 미사용)
Geo AI
가로 4:3, 원격탐사 Geo AI 학술 연구실 홈페이지의 고급 과학 시각화. 짙은 네이비 작업 공간에 하나의 강 유역을 담은 비스듬한 연속 지도 타일이 떠 있다. 화면 아래쪽 절반은 얇고 완전히 평평한 정사보정 근적외선 위성영상: 적자색 식생, 모자이크 농경지, 청회색 도심, 짙은 남색의 S자 강과 뚜렷한 도로가 실제 픽셀 텍스처로 보인다. 대각선 복원 전선을 따라 동일한 강과 도로가 정확히 이어지며 위쪽 절반에서는 지형이 솟아나 고도 차가 있는 솔리드 지표면이 되고 건물 매스가 영상의 건물 자리에서 솟는다. 복원 경계의 짧은 부분만 삼각망으로 드러낸다. 3D 구간의 시가지를 지나는 푸른 강을 따라 반투명 청록색 범람 가능 구역이 낮은 둔치와 저지대 시가지에만 겹쳐지고 높은 구릉에서 멈춘다. 원격탐사 관측, 3D 복원, 지형과 시가지 관계 해석의 흐름을 그림만으로 이해할 수 있게. 한 장의 정합된 지리 장면, 밝고 깨끗한 건물, 절제된 과학적 색채, 선명하고 명료한 큰 형태. 평면 영상, 건물, 푸른 범람 영역이 모두 중앙 65% 안에서 읽히도록. 과도한 발광, 점군, 위성 실물, 지구본, 위성 접시, UI, 레이블, 화살표, 문자, 로고 없음.

Physical AI
가로 4:3. 건설 로보틱스 연구실의 시뮬레이션 장면을 한눈에 읽히는 독창적인 고품질 3D 표지 일러스트로. 약간 높은 3/4 사선에서 전체 가상 건설현장을 내려다본다. 주제는 개별 로봇 제품이 아니라 여러 종류의 로봇이 한 현장의 공정을 함께 수행하는 시나리오. 중앙 배경에는 철근콘크리트 기둥과 강재 보가 드러난 2층 골조 한 동, 작은 타워크레인과 가설 안전난간. 아래쪽과 중앙에는 넓은 콘크리트 슬래브의 작업 마당, 적재 자재, 공사구역이 읽힌다. 한쪽에서는 흰색 카메라 마스트가 솟은 바퀴형 측량 로봇이 기둥을 관측하고 작은 반투명 카메라 시야가 기둥에 닿는다. 중앙에서는 주황색 저상 무인 운반차가 짧은 강재 꾸러미를 싣고 바닥의 청록색 예정 경로를 따라간다. 그 옆의 은회색 소형 2족 작업용 휴머노이드는 설치할 패널을 가이드한다. 셋은 구분되는 실루엣이고 실제 크기 비율, 각 로봇은 이미지 높이 8–18% 정도, 화면 전체는 건설현장. 공정 시뮬레이션임이 보이도록 골조 끝에 설치 예정 벽 패널 한 장만 옅은 시안 반투명 솔리드로 겹쳐 보여 주고 바닥에는 운반 경로의 경유점 두 개를 둔다. 고급 물리 기반 시뮬레이터로 렌더한 매끈한 콘크리트, 도장 강철과 사실적인 접촉 그림자, 차분한 잉크 네이비 가상 스튜디오, 보안 주황과 무채색·시안 팔레트. 현장 전체 경계가 보이는 공간감 있는 입체 모형, 소품이 정돈된 공학 시각화. 핵심 골조와 셋의 역할이 화면 중앙 65% 안에 모여 좁은 웹 크롭에도 잘 읽히게 하고, 화면 맨 아래는 짙고 조용하게. 거대 로봇, 클로즈업, 로봇팔 단독, 공장 작업대, 사족로봇, 도시 스카이라인, 분할 화면, 버텍스 점구름, 글자, 로고, UI 메뉴 없이.

참고 자료
홈 표지의 시뮬레이션 표현 — https://developer.nvidia.com/isaac/sim/
연구실 소개 및 연락처 — https://scsi.yonsei.ac.kr/
홈 협력 기관 로고 원본 — https://scsi.yonsei.ac.kr/images/logo/collaborators.png
강연 영상 및 강좌 — https://www.youtube.com/watch?v=4Kf6sMsR6Fk / https://www.youtube.com/watch?v=KrUmMny4vOU / https://www.coursera.org/learn/spatial-data-science/
연구 영상 — https://www.youtube.com/watch?v=LPlVFAjNoEY / https://www.youtube.com/watch?v=WQqyf68sYiQ
교수 소개 — https://civil.yonsei.ac.kr/civil_en/faculty/professor3.do
표지 구성 — https://www.ciplab.kr/home
메뉴와 콘텐츠 흐름 — https://www.cs.purdue.edu/urbx_lab/
People 카드 참고 — https://www.cs.purdue.edu/urbx_lab/people.html
Publications 구성 참고 — https://hongjo.github.io/publications/
Events 원본 — https://scsi.yonsei.ac.kr/news.html?type=event
Media 원본 — https://scsi.yonsei.ac.kr/news.html?type=media
Physical AI 시각 참고 — NVIDIA Isaac Sim 기술 블로그의 그림 3 (가상 작업 환경), 그림 7 (사족보행 로봇 시뮬레이션): https://developer.nvidia.com/blog/a-beginners-guide-to-simulating-and-testing-robots-with-ros-2-and-nvidia-isaac-sim/
사족보행 로봇의 지형 센서 참고 — https://isaac-sim.github.io/IsaacLab/main/source/how-to/add_sensors_on_robot.html

이전 연구 분야 일러스트 제작 프롬프트 (ImageGen, 현재 미사용)

assets/images/research-sim/physical-ai.jpg
Reimagine the two supplied NVIDIA Isaac Sim reference frames as a single original, publication-quality 2:1 wide research illustration for a university Physical AI lab. Reference 1 guides industrial digital-twin materials, modular structural scale and plausible lighting; reference 2 guides the anatomy and stance of an articulated simulation quadruped, not its screenshot UI. Compose a coherent new scene viewed from a low three-quarter engineering camera: a compact professional graphite and brushed-silver quadruped with restrained warm safety-amber upper plates, four complete articulated legs, clearly modeled actuator housings, a small forward RGB-D stereo camera and roof-mounted sensor, stepping up from a dark concrete floor onto a shallow precast concrete test slab. Center the complete robot at x50%, with strong profile separation, roughly 43 percent of frame width. Two front feet on the slab at slightly different depths, rear feet on the ground with believable contact shadows. A simulated building under construction surrounds it: concrete columns, steel frame, yellow safety railings, skylit bays, one neatly stacked pallet of materials, strong atmospheric perspective. The sensor's terrain estimate is visible only across the step and immediately around its feet as a small, sparse, evenly sampled grid of discrete cyan points conforming to the actual two levels, distinctly legible on the dark foreground ground. Show the whole robot body and provide room to walk. Neutral cool industrial daylight from clerestory windows, physically based ray-traced illumination, accurate material roughness, realistic joint proportions, deliberate clear composition, very fine engineering detail and nuanced light. Render as the crisp camera output of a high-end robotics simulation, not a photograph of a toy, not a blocky game asset. Restrained architectural palette of gunmetal, concrete grey and amber with small turquoise sensor samples. Pixelless high resolution, 2:1 wide canvas, important features central enough for a tighter mobile crop. No typography, text, logos, branding, emissive wires, giant grids, HUDs, split panels, people, interface chrome or watermark. It should immediately read as a robot perceiving terrain inside an accurately modeled virtual construction site.

assets/images/research-art/geo-ai.jpg
Wide landscape editorial scientific illustration for Yonsei SCSI Lab Geo AI research. Directly overhead remote sensing view of a winding green river flowing diagonally through Korean agricultural fields, small settlements and forested foothills. A few contiguous land parcels follow their exact organic boundaries with translucent teal and amber semantic classification color, image transitions naturally into normal photographic aerial land cover. Draw field segmentation like precise small shapes registered to the same terrain, quiet informative rather than flashy. Premium architectural visualization, fine real geographic texture, soft atmospheric daylight, slate and teal palette with restrained ochre. Continuous scene with a strong graphic river instantly recognizable in a thumbnail, 2:1 landscape crop-safe. No words, place labels, icons, logos, UI, legends, screens or multi-panel layout.

assets/images/research-art/mapping-science.jpg
Wide landscape editorial scientific illustration for Yonsei SCSI Lab Mapping Science. In an oblique street elevation view of one single mid-rise stone and concrete academic building, a detailed teal and light gray terrestrial LiDAR point cloud on the left transitions seamlessly along the exact same facade into precise pale wireframe and then into textured solid architectural geometry on the right. Strong straight cornices and window bays to show accurate registration, one cohesive building on a dark slate architectural-model studio background, understated shadow. Contemporary tactile engineering visualization, teal scan points and crisp pale structure. Wide 2:1 horizontal composition crop-safe, building centered and fills the image, recognizable even at thumbnail size. No device mockups, title, logos, annotations, split panels, grid legends or text.

assets/images/research-art/spatial-data-science.jpg
Wide landscape editorial concept illustration for Yonsei SCSI Lab Spatial Data Science. An oblique bird's-eye view of a detailed matte-scale model of a dense Seoul-like neighborhood: low-rise residential blocks, apartment towers, road intersections and a few urban trees. On the streets a handful of elegant amber and jade route traces follow the real lanes and gather at two clear hubs, expressing human mobility patterns. Building volumes ivory concrete, street planes desaturated deep blue, fine tree textures, soft dawn side lighting. Accurate architectural model craft, understated university research editorial imagery. Single strong city composition easily read at thumbnail scale; keep main hubs near center in a 2:1 horizontal crop. No text, logos, graph axes, numbers, legends, floating interfaces, diagram panels or border.
