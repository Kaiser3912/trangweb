"use client";

import React, { useState, useEffect } from 'react';

// --- ĐỊNH NGHĨA KIỂU DỮ LIỆU ---
type CardType = 'news'; // Chỉ còn duy nhất loại thẻ tin tức

interface CardData {
  id: string | number;
  type: CardType;
  title: string;
  content?: string;
  imageUrl?: string;
  isReal?: boolean;
  verdictExplanation?: string;
  verificationMethod?: string;
}

type GuessResult = 'correct' | 'incorrect' | null;
type ViewMode = 'library' | 'play' | 'build' | 'about';

// --- DỮ LIỆU MẶC ĐỊNH (52 LÁ BÀI TIN TỨC) ---
const generateDeck = (): CardData[] => {
  const deck: CardData[] = [];

  // Danh sách các mẫu tin thật (Kèm ảnh minh họa phù hợp)
  const realNewsList = [
    { title: "WHO cảnh báo về tình trạng thiếu hụt thiết bị y tế", content: "Tổ chức Y tế Thế giới (WHO) vừa đưa ra báo cáo kêu gọi các quốc gia tăng cường sản xuất và phân phối vật tư.", imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Nghiên cứu mới: Giấc ngủ ảnh hưởng trực tiếp đến hệ miễn dịch", content: "Các nhà khoa học chỉ ra rằng những người ngủ dưới 6 tiếng mỗi ngày có nguy cơ mắc bệnh cao hơn 30%.", imageUrl: "https://images.unsplash.com/photo-1511293706697-3f81e3a6e9a7?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Phát hiện loài sinh vật biển mới ở độ sâu 3000m", content: "Một nhóm thám hiểm đại dương vừa công bố hình ảnh về một loài sứa phát sáng chưa từng được ghi nhận trước đây.", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Công nghệ AI giúp phát hiện sớm ung thư", content: "Một mô hình trí tuệ nhân tạo mới được phát triển có khả năng nhận diện các tế bào ung thư với độ chính xác trên 90%.", imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Báo cáo: Nhiệt độ trung bình toàn cầu tiếp tục tăng", content: "Theo dữ liệu từ tổ chức khí tượng, năm qua tiếp tục là một trong những năm nóng nhất từng được ghi nhận.", imageUrl: "https://images.unsplash.com/photo-1561484930-998b6a7b22e8?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Doanh số xe điện toàn cầu đạt mức kỷ lục mới", content: "Thống kê cho thấy tỷ lệ tiêu thụ xe điện đã tăng trưởng 40% so với cùng kỳ năm ngoái nhờ các chính sách hỗ trợ.", imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Phát hiện hạt vi nhựa trong nước mưa ở nhiều khu vực", content: "Các nhà nghiên cứu môi trường đã tìm thấy dấu vết vi nhựa trong các mẫu nước mưa thu thập từ khắp nơi trên thế giới.", imageUrl: "https://images.unsplash.com/photo-1611273426858-450d8e814323?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Robot thám hiểm thu thập thành công mẫu đất đá trên sao Hỏa", content: "Cơ quan không gian xác nhận robot đã lấy mẫu lõi đất đá và cất giữ an toàn để chờ nhiệm vụ mang về Trái Đất.", imageUrl: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Năng lượng tái tạo chiếm tỷ trọng cao chưa từng có", content: "Năng lượng mặt trời và gió lần đầu tiên vượt qua mức sản lượng của nhiệt điện ở một số quốc gia châu Âu.", imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Khai quật hóa thạch loài khủng long hoàn toàn mới", content: "Một bộ xương gần như nguyên vẹn của loài khủng long ăn cỏ mới đã được tìm thấy tại Nam Mỹ.", imageUrl: "https://images.unsplash.com/photo-1518991043147-3bd4c1b97b0b?auto=format&fit=crop&w=400&h=200&q=80" }
  ];

  // Danh sách các mẫu tin giả (Kèm ảnh minh họa phù hợp)
  const fakeNewsList = [
    { title: "Chấn động: Uống nước chanh nóng chữa bách bệnh trong 24h", content: "Một bài đăng đang lan truyền chóng mặt khẳng định chỉ cần vắt chanh vào nước nóng sẽ diệt trừ mọi virus trong cơ thể.", imageUrl: "https://images.unsplash.com/photo-1513316139459-47e22129188e?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Bí mật bị giấu kín: Trái Đất thực chất là mặt phẳng", content: "Một đoạn video trên YouTube vừa đưa ra 'bằng chứng thép' cho thấy các hình ảnh từ vệ tinh đều là sản phẩm dàn dựng.", imageUrl: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Cảnh báo khẩn: Tắt điện thoại ngay đêm nay để tránh bức xạ", content: "Tin nhắn được chia sẻ liên tục qua Zalo cảnh báo người dùng phải tắt máy từ 12h đêm đến 3h sáng do từ trường vũ trụ nguy hiểm.", imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Sốc: Cà phê pha muối giúp tăng 300% trí nhớ ban đêm", content: "Một 'chuyên gia mạng' khuyên học sinh sinh viên nên thêm 2 muỗng muối vào ly cà phê để thức trắng đêm học bài cực kỳ hiệu quả.", imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Phát hiện UFO hạ cánh tại vùng ngoại ô", content: "Bức ảnh mờ ảo chụp một đĩa bay đang bay là là trên nóc nhà đang gây xôn xao cộng đồng mạng suốt tuần qua.", imageUrl: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Tìm thấy bằng chứng người cá có thật dưới đáy Thái Bình Dương", content: "Đoạn clip quay bằng điện thoại lặn cho thấy một sinh vật nửa người nửa cá đang bơi lội thu hút hàng triệu lượt xem.", imageUrl: "https://images.unsplash.com/photo-1518063056073-f11a8c8ba0fb?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Hé lộ tài liệu mật: Kim tự tháp do người ngoài hành tinh xây dựng", content: "Một bài blog trích dẫn 'tài liệu cổ' cho rằng công nghệ xây Kim Tự Tháp vượt quá khả năng của con người thời bấy giờ.", imageUrl: "https://images.unsplash.com/photo-1539650116574-1efb738914b3?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Cột sóng 5G là nguyên nhân gây lây lan virus hô hấp", content: "Cộng đồng mạng truyền tay nhau giả thuyết cho rằng sóng 5G làm suy yếu hệ miễn dịch, tạo điều kiện cho virus phát triển.", imageUrl: "https://images.unsplash.com/photo-1614064641913-6b3a2a47738b?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Kẻ du hành thời gian từ năm 3023 bị camera an ninh ghi hình", content: "Một người đàn ông biến mất đột ngột trong hẻm nhỏ được cho là người du hành thời gian vừa sử dụng cổng dịch chuyển.", imageUrl: "https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=400&h=200&q=80" },
    { title: "Cuộc đổ bộ mặt trăng 1969 hoàn toàn được quay tại phim trường", content: "Bài phân tích chỉ ra bóng đen và lá cờ bay trong môi trường không trọng lực chứng minh sự kiện này là giả mạo.", imageUrl: "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=400&h=200&q=80" }
  ];

  // 1. Tạo 26 lá tin thật
  for (let i = 0; i < 26; i++) {
    const data = realNewsList[i % realNewsList.length];
    deck.push({
      id: `temp-real-${i}`,
      type: 'news',
      title: data.title, // Giữ nguyên tiêu đề gốc để trộn xong mới đánh số
      content: data.content,
      imageUrl: data.imageUrl,
      isReal: true,
      verdictExplanation: 'Thông tin này xuất hiện trên nhiều nguồn báo chí, báo cáo khoa học và tổ chức uy tín trong nước cũng như quốc tế.',
      verificationMethod: 'Đối chiếu với các trang thông tin chính phủ (đuôi .gov) hoặc các hãng thông tấn lớn (Reuters, AP).'
    });
  }

  // 2. Tạo 26 lá tin giả
  for (let i = 0; i < 26; i++) {
    const data = fakeNewsList[i % fakeNewsList.length];
    deck.push({
      id: `temp-fake-${i}`,
      type: 'news',
      title: data.title,
      content: data.content,
      imageUrl: data.imageUrl,
      isReal: false,
      verdictExplanation: 'Không có bất kỳ nghiên cứu khoa học hay cơ quan báo chí chính thống nào xác nhận thông tin có tính chất giật gân này.',
      verificationMethod: 'Sử dụng Reverse Image Search (Tìm kiếm hình ảnh đảo ngược) hoặc tra cứu từ khóa trên Google để tìm nguồn gốc.'
    });
  }

  // 3. Trộn ngẫu nhiên (Shuffle) bộ bài để không bị đoán được chu kỳ
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  // 4. Gắn lại ID và thêm "Bản tin #1... #52" vào tiêu đề sau khi trộn
  return deck.map((card, index) => ({
    ...card,
    id: index + 1,
    title: `Bản tin #${index + 1}: ${card.title}`
  }));
};

const defaultDeck = generateDeck();

// --- COMPONENT THẺ BÀI ---
interface FlipCardProps {
  card: CardData;
  isFlipped: boolean;
  onGuess: (isRealGuess: boolean) => void;
  onNext: () => void;
  guessResult: GuessResult;
}

const FlipCard: React.FC<FlipCardProps> = ({ card, isFlipped, onGuess, onNext, guessResult }) => {
  if (!card) return null;

  return (
    <div className="relative w-80 h-[28rem] perspective-1000">
      <div className={`w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Mặt trước */}
        <div className="absolute w-full h-full backface-hidden bg-white dark:bg-slate-800 rounded-xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="h-40 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400 relative">
            {card.imageUrl ? (
              <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover" />
            ) : (
              <span>[Ảnh minh họa]</span>
            )}
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{card.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm flex-1">{card.content}</p>
            <div className="flex justify-between gap-3 mt-4">
              <button onClick={() => onGuess(true)} className="flex-1 py-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-400 dark:hover:bg-emerald-800 rounded-lg font-bold">TIN THẬT</button>
              <button onClick={() => onGuess(false)} className="flex-1 py-3 bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/50 dark:text-rose-400 dark:hover:bg-rose-800 rounded-lg font-bold">TIN GIẢ</button>
            </div>
          </div>
        </div>

        {/* Mặt sau */}
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-xl shadow-2xl flex flex-col p-6 border-4 ${
          card.isReal ? 'bg-emerald-50 border-emerald-500 dark:bg-emerald-950/30' : 'bg-rose-50 border-rose-500 dark:bg-rose-950/30'
        }`}>
          <div className="text-center mb-6">
            <h2 className={`text-3xl font-black ${card.isReal ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {card.isReal ? 'REAL' : 'FAKE'}
            </h2>
            {guessResult && (
              <div className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-bold ${guessResult === 'correct' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                {guessResult === 'correct' ? 'Bạn đoán ĐÚNG!' : 'Bạn đoán SAI!'}
              </div>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Giải thích:</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{card.verdictExplanation}</p>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Cách kiểm chứng:</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{card.verificationMethod}</p>
          </div>

          <button onClick={onNext} className="mt-6 w-full py-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg font-bold hover:opacity-90 transition-opacity">
            Lá Bài Tiếp Theo
          </button>
        </div>

      </div>
    </div>
  );
};

// --- TRANG CHÍNH APP ---
export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('about');
  const [deck, setDeck] = useState<CardData[]>(defaultDeck);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  
  // Game State
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [guessResult, setGuessResult] = useState<GuessResult>(null);

  // Toggle Dark Mode effect
  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const handleGuess = (isRealGuess: boolean) => {
    const currentCard = deck[currentIndex];
    if (currentCard && currentCard.type === 'news') {
      if (isRealGuess === currentCard.isReal) {
        setScore(score + 10);
        setGuessResult('correct');
      } else {
        setGuessResult('incorrect');
      }
      setIsFlipped(true);
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setGuessResult(null);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }, 300);
  };

  const handleReset = () => {
    setIsFlipped(false);
    setGuessResult(null);
    // Đợi thẻ úp lại rồi mới thay đổi nội dung và điểm để tạo cảm giác mượt mà
    setTimeout(() => {
      setDeck(generateDeck()); // Trộn lại bộ bài mới
      setCurrentIndex(0);
      setScore(0);
    }, 300);
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 overflow-hidden">
      
      {/* SIDEBAR BÊN TRÁI */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-colors duration-300 shrink-0">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 p-6 mb-2">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-500/30">F</div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Fake News</h1>
              <span className="text-teal-600 dark:text-teal-400 text-sm font-semibold tracking-widest uppercase">Detective</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="px-4 space-y-2">
            <button onClick={() => setCurrentView('about')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${currentView === 'about' ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Giới Thiệu
            </button>
            <button onClick={() => setCurrentView('library')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${currentView === 'library' ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              Thư Viện
            </button>
            <button onClick={() => setCurrentView('play')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${currentView === 'play' ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Chơi Game
            </button>
            <button onClick={() => setCurrentView('build')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${currentView === 'build' ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
              Danh Sách Bài
            </button>
          </nav>
        </div>

        {/* Nút Dark Mode */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-medium">
            <span className="flex items-center gap-3">
              {isDarkMode ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>}
              {isDarkMode ? 'Chế độ Tối' : 'Chế độ Sáng'}
            </span>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-teal-600' : 'bg-slate-300'}`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        
        {/* VIEW: THƯ VIỆN */}
        {currentView === 'library' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
              Thư viện Bộ bài
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500 transition-all cursor-pointer shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-400 text-xs font-bold px-2 py-1 rounded-md">
                    SYSTEM DEFAULT
                  </div>
                  <div className="text-slate-400 text-sm font-medium">{deck.length} Lá</div>
                </div>
                <h2 className="text-xl font-bold mb-2 text-teal-600 dark:text-teal-400">Fake News Detective</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">Bộ bài huấn luyện kỹ năng phát hiện tin giả. Bao gồm 52 câu hỏi tình huống thực tế.</p>
                <button onClick={() => setCurrentView('play')} className="mt-6 w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-900/30 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg text-sm font-bold transition-colors">
                  Chơi Ngay
                </button>
              </div>

              <div onClick={() => setCurrentView('build')} className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-5 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-teal-500 hover:text-teal-500 cursor-pointer transition-all min-h-[220px]">
                <div className="text-4xl mb-2 font-light">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                </div>
                <h2 className="text-lg font-bold">Xem Danh Sách ({deck.length})</h2>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CHƠI GAME */}
        {currentView === 'play' && (
          <div className="flex flex-col items-center justify-center min-h-full animate-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center w-full max-w-sm mb-6 px-2">
              <div className="flex gap-2">
                <div className="font-mono text-sm text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                  Lá bài: {currentIndex + 1} / {deck.length}
                </div>
                <div className="font-mono text-sm font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 px-3 py-1 rounded-full border border-teal-100 dark:border-teal-800 shadow-sm">
                  Điểm: {score}
                </div>
              </div>
              
              {/* Nút Reset */}
              <button 
                onClick={handleReset}
                className="p-1.5 text-slate-500 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/50 dark:text-slate-400 dark:hover:text-teal-400 rounded-full transition-colors shadow-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                title="Chơi lại từ đầu"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              </button>
            </div>
            
            <FlipCard card={deck[currentIndex]} isFlipped={isFlipped} onGuess={handleGuess} onNext={handleNextCard} guessResult={guessResult} />

            <div className="mt-8 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span>💡 Gợi ý: Hãy đọc kỹ tiêu đề và nội dung để phán đoán.</span>
            </div>
          </div>
        )}

        {/* VIEW: XEM DANH SÁCH LÁ BÀI (Đã gỡ bỏ form thêm/sửa) */}
        {currentView === 'build' && (
          <div className="animate-in fade-in duration-500 h-full max-w-4xl mx-auto flex flex-col">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">Danh sách Lá bài</h1>
              <p className="text-slate-500 dark:text-slate-400">Toàn bộ 52 lá bài phân biệt thật giả trong hệ thống.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm flex flex-col flex-1 overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                <h2 className="font-bold text-slate-700 dark:text-slate-300">Tổng cộng: {deck.length} lá</h2>
              </div>
              
              <div className="p-4 overflow-y-auto flex-1 space-y-3">
                {deck.map((card, idx) => (
                  <div key={card.id} className="flex items-center gap-4 p-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 hover:border-teal-500 transition-colors group shadow-sm">
                    
                    {/* Index / STT */}
                    <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500">
                      {idx + 1}
                    </div>
                    
                    <div className="flex-1 min-w-0 pr-4">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1 truncate">{card.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                        {card.content}
                      </p>
                    </div>

                    <div className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap ${card.isReal ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400'}`}>
                      {card.isReal ? 'TIN THẬT' : 'TIN GIẢ'}
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW: GIỚI THIỆU */}
        {currentView === 'about' && (
          <div className="animate-in fade-in duration-500 h-full max-w-4xl mx-auto flex flex-col items-center justify-center pb-20">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-10 text-center w-full max-w-md hover:border-teal-500 transition-colors">
              <div className="w-24 h-24 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Kiều Gia Bảo</h2>
              <p className="text-teal-600 dark:text-teal-400 font-mono text-xl font-bold tracking-widest bg-teal-50 dark:bg-teal-900/30 py-2 px-6 rounded-lg inline-block mt-2">
                51.01.104.128
              </p>
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
                <p className="font-medium">Tác giả / Nhà phát triển dự án</p>
                <p className="mt-1">Thám Tử Tin Giả (Fake News Detective)</p>
              </div>
            </div>
          </div>
        )}

      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}} />
    </div>
  );
}