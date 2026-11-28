// 공통 페이드인 애니메이션 및 모바일 내비게이션 토글
document.addEventListener('DOMContentLoaded', () => {
  // 모바일 메뉴 토글
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 페이드인 관찰자
  const targets = document.querySelectorAll('.fade-in-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => observer.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('visible'));
  }
});

// 명소 데이터
const PLACES_DATA = {
  yongduam: {
    id: 'yongduam',
    name: '용두암',
    tag: '제주의 대표 기암괴석',
    oneLiner: '바다를 향해 포효하는 용의 머리를 닮은 용담의 상징 바위',
    yongyongTip: '“파도가 철썩이는 날에 보면 진짜 용이 바다에서 솟아오르는 것 같아! 내 이름도 여기서 왔단다.”',
    image: 'images/yongduam.jpg',
    gradient: 'from-sky-400 to-blue-600',
    icon: '🐉',
    description:
      '용두암은 화산 활동으로 분출된 용암이 굳어져 만들어진 높이 약 10m의 기암괴석입니다. 오랜 세월 파도와 바람에 깎이면서 마치 용이 머리를 들고 바다로 뛰어들려는 듯한 역동적인 모습을 갖추게 되었습니다. 제주 시내와 공항에서 매우 가까워 제주 여행의 시작이나 마지막 코스로 많은 여행자가 찾습니다.',
    location: '제주특별자치도 제주시 용두암길 15 (용담2동)',
    howToGo: '제주국제공항에서 차량으로 약 10분 소요. 제주 시내버스(365, 315, 465번 등) 이용 후 용두암 정류장에서 도보 약 5분 거리입니다.',
    pros: [
      '제주공항에서 차로 10분 내외로 접근성이 매우 뛰어남',
      '검은 현무암 바위와 에메랄드빛 바다가 어우러진 시원한 해안 절경',
      '해 질 녘 붉게 물드는 노을과 어우러진 풍경이 인상적임'
    ],
    sources: [
      '사진 출처: 비짓제주 (Visit Jeju)',
      '한국관광공사 대한민국 구석구석'
    ]
  },
  yongyeon: {
    id: 'yongyeon',
    name: '용연다리 (용연구름다리)',
    tag: '계곡과 바다가 만나는 야경 명소',
    oneLiner: '에메랄드빛 용연 계곡 위를 가로지르는 낭만적인 구름다리',
    yongyongTip: '“낮에는 맑은 계곡물이 반짝이고, 밤에는 다리에 은은한 조명이 켜져서 산책하기 딱 좋아!”',
    image: 'images/yongyeon.jpg',
    gradient: 'from-cyan-400 to-sky-600',
    icon: '🌉',
    description:
      '용연은 한천의 하류에 위치한 깊은 연못으로, 기암절벽과 맑은 물이 어우러져 예로부터 선비들이 뱃놀이를 즐기던 명승지입니다. 계곡 양쪽 절벽을 잇는 용연구름다리(용연다리)를 건너면 발아래로 맑은 물과 바다가 만나는 풍경을 한눈에 담을 수 있으며, 밤에는 조명이 켜져 제주시 야경 산책 코스로도 인기가 높습니다.',
    location: '제주특별자치도 제주시 용담동 2581-4 일대',
    howToGo: '용두암에서 해안 산책로를 따라 동쪽으로 도보 약 10분 거리. 제주공항에서는 차량으로 약 10분 소요됩니다.',
    pros: [
      '용두암과 도보로 연결되어 함께 둘러보기 좋은 산책 코스',
      '계곡 양쪽 기암절벽과 바다를 동시에 감상할 수 있는 독특한 지형',
      '야간 경관 조명이 아름다워 저녁 산책 명소로 추천'
    ],
    sources: [
      '사진 출처: 비짓제주 (Visit Jeju)',
      '한국관광공사 대한민국 구석구석'
    ]
  },
  coastalroad: {
    id: 'coastalroad',
    name: '용담 해안도로',
    tag: '시원한 바다 드라이브 & 산책길',
    oneLiner: '공항 근처에서 바로 만나는 탁 트인 제주 바다 드라이브 코스',
    yongyongTip: '“비행기가 머리 위로 낮게 날아가는 모습도 볼 수 있고, 바다 바로 옆 카페에서 쉬어가기도 좋아!”',
    image: 'images/coastalroad.jpg',
    gradient: 'from-blue-400 to-indigo-500',
    icon: '🌊',
    description:
      '용담 해안도로(서해안로)는 용두암에서 시작해 어영공원과 도두동까지 이어지는 해안 도로입니다. 차창 밖으로 끝없이 펼쳐지는 푸른 제주 바다와 검은 현무암 해안을 따라 드라이브나 자전거 라이딩, 도보 산책을 즐길 수 있습니다. 도로변에는 바다를 바라보며 쉴 수 있는 카페와 쉼터가 많아 여행자들에게 사랑받는 길입니다.',
    location: '제주특별자치도 제주시 서해안로 일대 (용담동~도두동)',
    howToGo: '제주국제공항에서 차량으로 약 5~10분 거리. 용두암이나 어영공원을 기점으로 해안을 따라 이동하면 됩니다.',
    pros: [
      '공항과 시내에서 가장 빠르게 닿을 수 있는 탁 트인 바다 코스',
      '해안 산책로와 쉼터가 잘 정비되어 있어 걷기 편함',
      '제주 바다 위로 착륙하는 비행기 풍경과 일몰 감상 가능'
    ],
    sources: [
      '사진 출처: 비짓제주 (Visit Jeju)',
      '한국관광공사 대한민국 구석구석'
    ]
  },
  dodubong: {
    id: 'dodubong',
    name: '도두봉',
    tag: '공항과 바다가 한눈에 들어오는 오름',
    oneLiner: '정상에서 제주시내와 바다, 비행기까지 조망하는 아담한 오름',
    yongyongTip: '“높지 않아서 가볍게 오르기 좋고, 정상에 있는 키세스 존에서 사진 찍으면 정말 예뻐!”',
    image: 'images/dodubong.jpg',
    gradient: 'from-teal-400 to-sky-500',
    icon: '⛰️',
    description:
      '도두봉은 해발 약 65m의 나지막한 오름으로, 용담 해안도로 서쪽 끝자락인 도두동에 자리하고 있습니다. 정상까지 오르는 길이 완만하고 숲길이 잘 정비되어 있어 남녀노소 누구나 가볍게 오를 수 있습니다. 정상에 오르면 푸른 제주 바다와 도두항, 제주시내, 그리고 제주공항을 오가는 비행기까지 한눈에 담을 수 있습니다.',
    location: '제주특별자치도 제주시 도두일동 산1 일대',
    howToGo: '제주국제공항에서 차량으로 약 10분 소요. 용담 해안도로를 따라 서쪽으로 이동하면 도두봉 입구와 도두항이 나옵니다.',
    pros: [
      '왕복 20~30분 내외로 가볍게 오를 수 있는 낮은 오름',
      '정상에서 바다, 한라산, 공항 활주로를 동시에 조망 가능',
      '나무 터널 포토스팟(일명 키세스 존)으로 사진 찍기 좋음'
    ],
    sources: [
      '사진 출처: 웰로',
      '제주관광공사 비짓제주 (Visit Jeju)'
    ]
  }
};
