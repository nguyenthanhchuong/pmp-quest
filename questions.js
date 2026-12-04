// Ngân hàng câu hỏi PMP Quest. Toàn bộ là câu hỏi GỐC viết lại theo phạm vi kiến thức,
// KHÔNG chép từ đề của PMI hay các khoá luyện thi. Chưa được PMI kiểm duyệt — câu nghi
// ngờ thì bấm "Báo câu sai" trong app rồi rà lại.
//
// Cấu trúc một câu:
//   id      mã duy nhất (P = People, R = Process, B = Business Environment)
//   domain  "people" | "process" | "business"
//   topic   chủ đề ngắn (tiếng Việt)
//   q       { en, vi } đề bài
//   opts    đúng 4 đáp án, mỗi đáp án { en, vi }
//   a       vị trí đáp án đúng trong opts (0-3). App tự xáo thứ tự khi hiển thị.
//   exp     giải thích tiếng Việt: vì sao đúng và vì sao các đáp án kia sai
// Thêm câu mới: chép một khối bên dưới, đổi id, rồi mở test.html để kiểm tra cấu trúc.
const QUESTIONS = [
  // ===================== PEOPLE =====================
  {
    id: "P01", domain: "people", topic: "Quản lý xung đột",
    q: {
      en: "Two senior developers strongly disagree about the technical approach for a key feature. The argument has stalled the team for two days. You have listened to both sides separately. What should you do NEXT?",
      vi: "Hai lập trình viên cấp cao bất đồng gay gắt về cách tiếp cận kỹ thuật cho một tính năng quan trọng. Cuộc tranh cãi làm cả nhóm đình trệ hai ngày. Anh/chị đã nghe riêng từng người. Bước tiếp theo nên làm gì?"
    },
    opts: [
      { en: "Choose the technically stronger approach yourself and instruct both developers to follow it without further debate.", vi: "Tự chọn cách tiếp cận mạnh hơn về kỹ thuật và yêu cầu cả hai làm theo, không tranh luận thêm." },
      { en: "Bring both together and facilitate a problem-solving discussion based on project goals and facts.", vi: "Họp cả hai, điều phối thảo luận giải quyết vấn đề dựa trên mục tiêu dự án và dữ kiện." },
      { en: "Escalate the disagreement to the sponsor and ask for a binding decision before trying to resolve it yourself.", vi: "Chuyển mâu thuẫn lên nhà tài trợ và xin quyết định ràng buộc trước khi tự tìm cách giải quyết." },
      { en: "Ask each developer to give up half of their approach so both are equally unhappy and the work can move on.", vi: "Yêu cầu mỗi người bỏ một nửa cách của mình để cả hai cùng chịu thiệt như nhau và công việc đi tiếp." }
    ],
    a: 1,
    exp: "Đáp án đúng: hợp tác/giải quyết vấn đề (collaborate/problem solve) là cách bền vững nhất vì dựa trên dữ kiện và mục tiêu chung, và là lựa chọn ưu tiên khi còn thời gian và các bên có thiện chí. Tự quyết định là ép buộc (force): nhanh nhưng làm tổn hại quan hệ và động lực. Leo thang lên nhà tài trợ là bước sau cùng khi PM không tự giải quyết được. Mỗi người bỏ một nửa là thỏa hiệp (compromise): ai cũng mất một phần nên giải pháp thường yếu hơn."
  },
  {
    id: "P02", domain: "people", topic: "Lãnh đạo phục vụ",
    q: {
      en: "In an agile project, a developer reports she has been blocked for three days waiting for access to a test environment controlled by another department. As a servant leader, what should you do?",
      vi: "Trong dự án agile, một lập trình viên báo cô bị chặn ba ngày vì chờ quyền truy cập môi trường kiểm thử do phòng ban khác quản lý. Là người lãnh đạo phục vụ, anh/chị nên làm gì?"
    },
    opts: [
      { en: "Contact the owning department, work to remove the blocker, and update the team on progress.", vi: "Liên hệ phòng ban quản lý, chủ động gỡ trở ngại và cập nhật tiến độ cho nhóm." },
      { en: "Tell her to find a workaround on her own and report back if she is still stuck.", vi: "Bảo cô tự tìm cách xoay xở rồi báo lại nếu vẫn còn bị kẹt." },
      { en: "Record it in the risk register and review it at the next monthly risk meeting.", vi: "Ghi vào sổ rủi ro và xem lại trong buổi họp rủi ro hằng tháng tới." },
      { en: "Wait for the end-of-sprint retrospective and discuss it there with the whole team.", vi: "Chờ đến buổi retrospective cuối sprint rồi thảo luận cùng cả nhóm." }
    ],
    a: 0,
    exp: "Đáp án đúng: người lãnh đạo phục vụ (servant leader) chủ động gỡ trở ngại (impediment) cho nhóm và cập nhật tiến độ. Bảo người đang bị chặn tự xoay xở là đẩy trách nhiệm. Ghi vào sổ rủi ro là sai vì đây là vấn đề đã xảy ra (issue) cần xử lý ngay, không phải rủi ro tương lai. Chờ retrospective là quá chậm: trở ngại phải được gỡ càng sớm càng tốt."
  },
  {
    id: "P03", domain: "people", topic: "Gắn kết bên liên quan",
    q: {
      en: "A senior executive with high power and high interest has become openly critical of the project in meetings. What is the BEST action?",
      vi: "Một lãnh đạo cấp cao có quyền lực cao và mức quan tâm cao bắt đầu công khai chỉ trích dự án trong các cuộc họp. Hành động tốt nhất là gì?"
    },
    opts: [
      { en: "Send the executive more detailed weekly status reports and hope the transparency calms the criticism.", vi: "Gửi cho vị lãnh đạo thêm báo cáo tình hình chi tiết hằng tuần và hy vọng sự minh bạch làm dịu chỉ trích." },
      { en: "Reduce the executive's access to project information so that further criticism cannot derail the project.", vi: "Hạn chế quyền xem thông tin dự án của vị lãnh đạo để những chỉ trích thêm không làm hỏng dự án." },
      { en: "Meet the executive privately to understand the concerns, then update the stakeholder engagement plan.", vi: "Gặp riêng vị lãnh đạo để hiểu mối lo ngại, sau đó cập nhật kế hoạch gắn kết bên liên quan." },
      { en: "Ask the sponsor to remove the executive from the stakeholder list so the team can focus on delivery.", vi: "Đề nghị nhà tài trợ loại vị lãnh đạo khỏi danh sách bên liên quan để nhóm tập trung giao hàng." }
    ],
    a: 2,
    exp: "Đáp án đúng: với bên liên quan quyền lực cao, quan tâm cao cần quản lý chặt chẽ (manage closely): gặp trực tiếp để hiểu mối lo ngại, rồi điều chỉnh kế hoạch gắn kết (stakeholder engagement plan). Gửi thêm báo cáo chỉ là thông tin một chiều, chưa giải quyết nguyên nhân. Hạn chế thông tin làm tình hình xấu đi vì thiếu minh bạch. Loại người có quyền lực cao khỏi danh sách là không thể và không hợp lệ."
  },
  {
    id: "P04", domain: "people", topic: "Phát triển nhóm",
    q: {
      en: "A newly formed team is arguing about roles and how work should be done, and members compete for influence. According to the Tuckman ladder, which stage is the team in, and what is the best response?",
      vi: "Một nhóm mới thành lập đang tranh cãi về vai trò và cách làm việc, các thành viên giành ảnh hưởng với nhau. Theo mô hình Tuckman, nhóm đang ở giai đoạn nào và cách ứng xử tốt nhất là gì?"
    },
    opts: [
      { en: "Forming: give detailed direction, assign every task, and keep close control of the daily work.", vi: "Forming: chỉ dẫn chi tiết, giao từng việc và kiểm soát sát công việc hằng ngày." },
      { en: "Storming: coach the team, clarify roles and decision rights, and reinforce the ground rules.", vi: "Storming: huấn luyện nhóm, làm rõ vai trò và quyền ra quyết định, củng cố quy tắc làm việc." },
      { en: "Performing: delegate fully and step back, since the team can manage its own conflicts.", vi: "Performing: ủy quyền hoàn toàn và lùi lại vì nhóm tự xử lý được xung đột." },
      { en: "Adjourning: begin transition activities, release members, and capture lessons learned.", vi: "Adjourning: bắt đầu các việc chuyển giao, giải phóng thành viên và ghi nhận bài học." }
    ],
    a: 1,
    exp: "Đáp án đúng: tranh cãi về vai trò và giành ảnh hưởng là dấu hiệu giai đoạn Storming (xung đột). PM nên huấn luyện (coaching), làm rõ vai trò, củng cố quy tắc làm việc (ground rules) và hỗ trợ giải quyết xung đột. Forming là giai đoạn mới làm quen, chưa có xung đột; Performing là khi nhóm đã vận hành trơn tru; Adjourning là khi dự án kết thúc và nhóm giải tán."
  },
  {
    id: "P05", domain: "people", topic: "Nhóm làm việc từ xa",
    q: {
      en: "A project team is spread across three time zones. Misunderstandings are increasing because most communication is by email. What is the BEST action?",
      vi: "Nhóm dự án làm việc ở ba múi giờ. Hiểu lầm ngày càng nhiều vì phần lớn trao đổi qua email. Hành động tốt nhất là gì?"
    },
    opts: [
      { en: "Require everyone to join daily meetings at the project manager's local time, even if it is inconvenient for others.", vi: "Yêu cầu mọi người dự họp hằng ngày theo giờ địa phương của PM, dù bất tiện cho các múi giờ khác." },
      { en: "Move all communication to email, require read receipts, and log every message in a shared archive.", vi: "Chuyển toàn bộ trao đổi sang email, bắt buộc xác nhận đã đọc và lưu mọi thư vào kho chung." },
      { en: "Agree communication norms (channels, response times, overlap hours) in the team charter and use video for complex topics.", vi: "Thống nhất quy ước giao tiếp (kênh, thời gian phản hồi, khung giờ chồng lấn) trong team charter và dùng video cho vấn đề phức tạp." },
      { en: "Ask team members to resolve misunderstandings among themselves and escalate only if it becomes serious.", vi: "Yêu cầu các thành viên tự giải quyết hiểu lầm với nhau và chỉ báo lên khi nghiêm trọng." }
    ],
    a: 2,
    exp: "Đáp án đúng: nhóm ảo cần thỏa thuận chung về giao tiếp (kênh, thời gian phản hồi, khung giờ chồng lấn) ghi vào team charter, kèm kênh giàu thông tin như video cho vấn đề phức tạp. Bắt họp theo giờ của PM là thiếu công bằng với các múi giờ khác. Chỉ dùng email làm vấn đề nặng hơn vì thiếu ngữ cảnh. Để các thành viên tự lo là bỏ mặc, PM mất vai trò điều phối."
  },
  {
    id: "P06", domain: "people", topic: "Hiệu suất thành viên",
    q: {
      en: "A team member who previously performed well has missed several deadlines in the last month. What should you do FIRST?",
      vi: "Một thành viên trước đây làm tốt đã trễ nhiều hạn chót trong tháng qua. Việc đầu tiên nên làm là gì?"
    },
    opts: [
      { en: "Start the formal disciplinary process, since the missed deadlines are well documented.", vi: "Bắt đầu quy trình kỷ luật chính thức vì các lần trễ hạn đã có hồ sơ rõ ràng." },
      { en: "Quietly reassign the member's tasks to others so the team stays on schedule.", vi: "Lặng lẽ chuyển công việc của người đó cho người khác để nhóm giữ được tiến độ." },
      { en: "Meet privately with the team member to understand the cause and offer support.", vi: "Gặp riêng thành viên để tìm hiểu nguyên nhân và đề nghị hỗ trợ." },
      { en: "Report the performance problem to the functional manager and let them handle the member.", vi: "Báo cáo vấn đề hiệu suất cho quản lý chức năng và để họ xử lý với thành viên." }
    ],
    a: 2,
    exp: "Đáp án đúng: cần tìm hiểu nguyên nhân (quá tải, thiếu kỹ năng, vấn đề cá nhân...) trước khi hành động; trò chuyện riêng thể hiện trí tuệ cảm xúc và sự tôn trọng. Kỷ luật, chuyển việc ngầm hay báo cáo đều vội vàng khi chưa biết nguyên nhân; chỉ nên cân nhắc sau khi đã trao đổi và hỗ trợ mà không cải thiện."
  },
  {
    id: "P07", domain: "people", topic: "Nhóm tự tổ chức",
    q: {
      en: "In an agile project, the team asks the project manager to assign tasks for the upcoming iteration. What is the BEST response?",
      vi: "Trong dự án agile, nhóm đề nghị PM giao việc cho vòng lặp sắp tới. Cách phản hồi tốt nhất là gì?"
    },
    opts: [
      { en: "Assign tasks according to each person's job title and past experience to keep work efficient.", vi: "Giao việc theo chức danh và kinh nghiệm trước đây của từng người để công việc hiệu quả." },
      { en: "Encourage the team to pick tasks from the backlog in iteration planning, and coach as needed.", vi: "Khuyến khích nhóm tự chọn việc từ backlog khi lập kế hoạch vòng lặp, và huấn luyện khi cần." },
      { en: "Ask the product owner to assign the tasks to individuals based on business priority.", vi: "Nhờ Product Owner giao việc cho từng cá nhân dựa trên ưu tiên kinh doanh." },
      { en: "Refuse and tell the team that the project manager should not be involved at all in iteration work.", vi: "Từ chối và nói rằng PM không nên tham gia gì vào công việc của vòng lặp." }
    ],
    a: 1,
    exp: "Đáp án đúng: nhóm agile tự tổ chức (self-organizing): thành viên tự nhận việc từ backlog khi lập kế hoạch vòng lặp; PM/Scrum Master huấn luyện và hỗ trợ. Giao việc theo chức danh là kiểu chỉ huy - kiểm soát, trái tinh thần agile. Product Owner quản lý thứ tự ưu tiên chứ không giao việc cho từng người. Từ chối hoàn toàn là bỏ mặc nhóm, không hỗ trợ."
  },
  {
    id: "P08", domain: "people", topic: "Thương lượng nguồn lực",
    q: {
      en: "A functional manager announces he will pull a key engineer from your project in two weeks for another department's work. What should you do FIRST?",
      vi: "Một quản lý chức năng thông báo sẽ rút kỹ sư chủ chốt khỏi dự án sau hai tuần để làm việc cho phòng ban khác. Việc đầu tiên nên làm là gì?"
    },
    opts: [
      { en: "Accept the decision, since the functional manager owns the engineer, and update the schedule accordingly.", vi: "Chấp nhận quyết định vì quản lý chức năng quản lý kỹ sư đó, rồi cập nhật tiến độ tương ứng." },
      { en: "Escalate immediately to the CEO and ask for the engineer to be ring-fenced for the entire project duration.", vi: "Leo thang ngay lên tổng giám đốc và đề nghị giữ riêng kỹ sư cho toàn bộ thời gian dự án." },
      { en: "Meet the functional manager, present the impact with data, and negotiate an alternative such as partial allocation.", vi: "Gặp quản lý chức năng, trình bày tác động bằng dữ liệu và thương lượng phương án khác như phân bổ một phần." },
      { en: "Keep the engineer on the project and avoid telling the manager until the key deliverable is finished.", vi: "Giữ kỹ sư lại dự án và chưa báo cho quản lý cho đến khi hoàn thành sản phẩm chính." }
    ],
    a: 2,
    exp: "Đáp án đúng: thương lượng (negotiate) với quản lý chức năng bằng dữ liệu về tác động là bước đầu tiên; nếu không giải quyết được mới leo thang lên nhà tài trợ. Chấp nhận ngay là không cố gắng bảo vệ dự án. Leo thang lên CEO là quá sớm và bỏ qua cấp trực tiếp. Giữ người mà không báo là thiếu trung thực, gây xung đột và vi phạm đạo đức nghề nghiệp."
  },
  {
    id: "P09", domain: "people", topic: "Khoảng trống kỹ năng",
    q: {
      en: "The project requires a new technology that the team has never used. What should you do?",
      vi: "Dự án đòi hỏi một công nghệ mới mà nhóm chưa từng dùng. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Assume the team will learn on the job and keep the current plan and schedule unchanged.", vi: "Giả định nhóm sẽ vừa làm vừa học và giữ nguyên kế hoạch, tiến độ hiện tại." },
      { en: "Assess the skill gap, arrange training or mentoring, and update the resource plan and schedule.", vi: "Đánh giá khoảng trống kỹ năng, sắp xếp đào tạo hoặc kèm cặp, và cập nhật kế hoạch nguồn lực và tiến độ." },
      { en: "Replace the whole team with external contractors who already have the technology skills.", vi: "Thay toàn bộ nhóm bằng nhà thầu bên ngoài đã có sẵn kỹ năng về công nghệ đó." },
      { en: "Remove the technology from the scope without consulting stakeholders or the sponsor.", vi: "Bỏ công nghệ đó khỏi phạm vi mà không hỏi các bên liên quan hay nhà tài trợ." }
    ],
    a: 1,
    exp: "Đáp án đúng: đánh giá khoảng trống kỹ năng, đào tạo hoặc kèm cặp, rồi cập nhật kế hoạch nguồn lực và tiến độ cho sát thực tế. Giả định nhóm tự học là coi nhẹ rủi ro. Thay cả nhóm quá cực đoan và tốn kém. Bỏ công nghệ khỏi phạm vi mà không qua các bên liên quan và quy trình kiểm soát thay đổi là sai."
  },
  {
    id: "P10", domain: "people", topic: "Điều phối cuộc họp",
    q: {
      en: "In team meetings a few loud members dominate while quieter members rarely speak, and decisions favor the loud voices. What is the BEST approach?",
      vi: "Trong các cuộc họp nhóm, vài người nói to chi phối còn người trầm lặng hiếm khi phát biểu, quyết định nghiêng về người nói to. Cách tiếp cận tốt nhất là gì?"
    },
    opts: [
      { en: "Let the team continue as it is, because quiet members will speak up when they feel comfortable enough.", vi: "Cứ để vậy, vì người trầm lặng sẽ lên tiếng khi họ cảm thấy đủ thoải mái." },
      { en: "Exclude the loud members from the meetings so that the quieter members can finally be heard.", vi: "Loại những người nói to khỏi cuộc họp để người trầm lặng cuối cùng cũng được lắng nghe." },
      { en: "Make all decisions yourself after the meetings to avoid any further conflict in the team.", vi: "Tự quyết mọi việc sau các cuộc họp để tránh thêm xung đột trong nhóm." },
      { en: "Set ground rules and use round-robin or anonymous input to hear every member's view.", vi: "Đặt quy tắc họp và dùng kỹ thuật lần lượt từng người hoặc góp ý ẩn danh để nghe ý kiến mọi người." }
    ],
    a: 3,
    exp: "Đáp án đúng: quy tắc họp (ground rules) và kỹ thuật có cấu trúc (lần lượt từng người, nhóm danh định, góp ý ẩn danh) giúp mọi người đóng góp công bằng. Để nguyên là để vấn đề tiếp diễn. Loại người nói to gây chia rẽ. Tự quyết mọi việc tước quyền của nhóm và bỏ qua trí tuệ tập thể."
  },
  {
    id: "P11", domain: "people", topic: "Retrospective",
    q: {
      en: "At each retrospective the team raises the same issue, but nothing changes between iterations. What should you do?",
      vi: "Ở mỗi buổi retrospective nhóm đều nêu cùng một vấn đề nhưng giữa các vòng lặp không có gì thay đổi. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Stop holding retrospectives for now, since they are not producing any visible improvement and waste team time.", vi: "Tạm ngừng tổ chức retrospective vì không tạo ra cải tiến nào thấy được và tốn thời gian của nhóm." },
      { en: "Tell the team to stop raising the same complaint and focus on delivering the sprint commitments.", vi: "Bảo nhóm đừng nêu mãi cùng một than phiền nữa mà tập trung giao đủ cam kết của sprint." },
      { en: "Turn the top issue into an improvement action with an owner, put it in the backlog, and review it next time.", vi: "Biến vấn đề hàng đầu thành hành động cải tiến có người phụ trách, đưa vào backlog và kiểm tra lại ở lần sau." },
      { en: "Record the issue in the lessons learned register and review it with the sponsor at project closure.", vi: "Ghi vào sổ bài học kinh nghiệm và xem lại cùng nhà tài trợ khi đóng dự án." }
    ],
    a: 2,
    exp: "Đáp án đúng: retrospective chỉ hữu ích khi biến vấn đề thành hành động cải tiến cụ thể, có người chịu trách nhiệm, đưa vào backlog và kiểm tra lại ở lần sau. Ngừng retrospective bỏ mất cơ hội cải tiến liên tục. Bảo nhóm đừng than phiền làm mất sự cởi mở. Chờ đến lúc đóng dự án là quá muộn, bài học cần áp dụng ngay trong dự án."
  },
  {
    id: "P12", domain: "people", topic: "Đạo đức nghề nghiệp",
    q: {
      en: "During a review you discover that a team member copied licensed third-party code into the deliverable without a valid license. What should you do?",
      vi: "Trong lúc rà soát, anh/chị phát hiện một thành viên chép mã nguồn có bản quyền của bên thứ ba vào sản phẩm mà không có giấy phép hợp lệ. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Quietly replace the code and say nothing, because the issue is fixed before the customer or any other party is affected.", vi: "Lặng lẽ thay mã và không nói gì, vì lỗi đã được sửa trước khi khách hàng hay ai khác bị ảnh hưởng." },
      { en: "Wait to see whether the customer or an auditor notices the copied code before deciding whether to raise it.", vi: "Chờ xem khách hàng hoặc kiểm toán viên có phát hiện mã sao chép không rồi mới quyết định có nêu ra không." },
      { en: "Report it per policy to legal or compliance and the sponsor, remove or license the code, and record the lesson.", vi: "Báo cáo theo chính sách cho pháp chế hoặc tuân thủ và nhà tài trợ, gỡ hoặc mua giấy phép cho mã đó, và ghi nhận bài học." },
      { en: "Ask the team member to keep it confidential and promise not to repeat the mistake in future work.", vi: "Yêu cầu thành viên đó giữ bí mật và hứa không lặp lại sai sót trong công việc sau này." }
    ],
    a: 2,
    exp: "Đáp án đúng: quy tắc đạo đức nghề nghiệp của PMI đòi hỏi trung thực và tuân thủ: báo cáo theo chính sách tổ chức, khắc phục (gỡ hoặc mua giấy phép) và ghi nhận bài học. Lặng lẽ sửa, chờ khách hàng phát hiện hay yêu cầu giữ bí mật đều là che giấu vi phạm, để lại rủi ro pháp lý và tổn hại uy tín."
  },
  {
    id: "P13", domain: "people", topic: "Làm thêm giờ kéo dài",
    q: {
      en: "The team has worked mandatory overtime for two months. Morale is dropping and defects are rising. What should you do?",
      vi: "Nhóm đã làm thêm giờ bắt buộc suốt hai tháng. Tinh thần giảm sút và lỗi tăng lên. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Continue the overtime for now and add a generous bonus at the end of the project to compensate.", vi: "Tiếp tục làm thêm giờ trước mắt và thưởng hậu hĩnh khi dự án kết thúc để bù đắp." },
      { en: "Review the workload with the sponsor and adjust scope, schedule, or resources to stop sustained overtime.", vi: "Cùng nhà tài trợ xem lại khối lượng công việc và điều chỉnh phạm vi, tiến độ hoặc nguồn lực để chấm dứt làm thêm giờ kéo dài." },
      { en: "Replace the team members with the lowest morale before their attitude spreads to the rest of the team.", vi: "Thay những thành viên có tinh thần thấp nhất trước khi thái độ đó lan sang cả nhóm." },
      { en: "Reduce the testing effort for the next few weeks so the team can catch up on the schedule.", vi: "Cắt giảm công sức kiểm thử trong vài tuần tới để nhóm bắt kịp tiến độ." }
    ],
    a: 1,
    exp: "Đáp án đúng: làm thêm giờ kéo dài làm giảm năng suất và chất lượng; cần cùng nhà tài trợ điều chỉnh phạm vi, tiến độ hoặc nguồn lực. Thưởng cuối dự án chỉ che đậy vấn đề. Thay người là đổ lỗi cho cá nhân. Cắt kiểm thử làm lỗi tăng thêm và gây hậu quả lớn hơn."
  },

  // ===================== PROCESS =====================
  {
    id: "R01", domain: "process", topic: "Kiểm soát thay đổi",
    q: {
      en: "During a site visit, the customer verbally asks you to add a small feature, saying it will only take a day. What should you do?",
      vi: "Trong một chuyến thăm công trường, khách hàng nói miệng yêu cầu thêm một tính năng nhỏ và bảo chỉ mất một ngày. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Add the feature immediately since it is small and keeps the customer happy.", vi: "Thêm ngay vì nhỏ và làm khách hàng hài lòng." },
      { en: "Refuse the request outright because the feature is not in the scope baseline.", vi: "Từ chối thẳng yêu cầu vì tính năng không có trong đường cơ sở phạm vi." },
      { en: "Thank the customer, assess the impact, and submit it through integrated change control.", vi: "Cảm ơn khách hàng, đánh giá tác động và đưa vào quy trình kiểm soát thay đổi tích hợp." },
      { en: "Ask the sponsor to approve it informally by phone so work can start.", vi: "Nhờ nhà tài trợ đồng ý không chính thức qua điện thoại để bắt đầu làm." }
    ],
    a: 2,
    exp: "Đáp án đúng: mọi thay đổi, dù nhỏ, phải được đánh giá tác động và đi qua kiểm soát thay đổi tích hợp (integrated change control). Thêm ngay là leo thang phạm vi (scope creep). Từ chối máy móc bỏ qua bước đánh giá, có thể bỏ lỡ thay đổi có giá trị. Phê duyệt không chính thức qua điện thoại không để lại hồ sơ."
  },
  {
    id: "R02", domain: "process", topic: "Ứng phó rủi ro",
    q: {
      en: "A project depends on a vendor who may deliver late. The team negotiates a fixed-price contract with delay penalties so that the vendor bears the cost of any delay. Which risk response strategy is this?",
      vi: "Dự án phụ thuộc vào một nhà cung cấp có thể giao trễ. Nhóm đàm phán hợp đồng giá cố định có phạt trễ để nhà cung cấp chịu chi phí nếu chậm. Đây là chiến lược ứng phó rủi ro nào?"
    },
    opts: [
      { en: "Avoid", vi: "Né tránh (avoid)" },
      { en: "Transfer", vi: "Chuyển giao (transfer)" },
      { en: "Mitigate", vi: "Giảm thiểu (mitigate)" },
      { en: "Accept", vi: "Chấp nhận (accept)" }
    ],
    a: 1,
    exp: "Đáp án đúng: chuyển giao (transfer) đẩy tác động tài chính của rủi ro sang bên thứ ba, ví dụ qua hợp đồng giá cố định có phạt, bảo hiểm, bảo lãnh. Lưu ý: chuyển giao không loại bỏ rủi ro, chỉ chuyển trách nhiệm chi trả. Né tránh là loại bỏ nguyên nhân; giảm thiểu là giảm xác suất hoặc tác động; chấp nhận là không chủ động làm gì."
  },
  {
    id: "R03", domain: "process", topic: "Phân tích rủi ro (EMV)",
    q: {
      en: "Risk A has a 30% probability and an impact of -$50,000. Opportunity B has a 20% probability and an impact of +$40,000. What is the combined expected monetary value (EMV)?",
      vi: "Rủi ro A có xác suất 30% và tác động -50.000 USD. Cơ hội B có xác suất 20% và tác động +40.000 USD. Giá trị tiền tệ kỳ vọng (EMV) tổng hợp là bao nhiêu?"
    },
    opts: [
      { en: "-$23,000", vi: "-23.000 USD" },
      { en: "-$15,000", vi: "-15.000 USD" },
      { en: "-$7,000", vi: "-7.000 USD" },
      { en: "+$7,000", vi: "+7.000 USD" }
    ],
    a: 2,
    exp: "Đáp án đúng: -7.000 USD. EMV = xác suất × tác động. Rủi ro A: 0,30 × (-50.000) = -15.000. Cơ hội B: 0,20 × 40.000 = +8.000. Tổng: -15.000 + 8.000 = -7.000. Đáp án -15.000 chỉ tính riêng rủi ro; -23.000 là trừ cơ hội thay vì cộng; +7.000 sai dấu."
  },
  {
    id: "R04", domain: "process", topic: "Giá trị thu được (EVM)",
    q: {
      en: "A project has EV = $40,000, AC = $50,000, and PV = $45,000. What is the project status?",
      vi: "Một dự án có EV = 40.000 USD, AC = 50.000 USD và PV = 45.000 USD. Tình trạng dự án là gì?"
    },
    opts: [
      { en: "Under budget and ahead of schedule", vi: "Dưới ngân sách và vượt tiến độ" },
      { en: "Over budget and behind schedule", vi: "Vượt ngân sách và chậm tiến độ" },
      { en: "Over budget but ahead of schedule", vi: "Vượt ngân sách nhưng vượt tiến độ" },
      { en: "Under budget but behind schedule", vi: "Dưới ngân sách nhưng chậm tiến độ" }
    ],
    a: 1,
    exp: "Đáp án đúng: CPI = EV/AC = 40.000/50.000 = 0,80 (dưới 1: chi vượt ngân sách). SPI = EV/PV = 40.000/45.000 ≈ 0,89 (dưới 1: chậm tiến độ). Vậy vượt ngân sách và chậm tiến độ. Nhớ: CPI hay SPI lớn hơn 1 là tốt, nhỏ hơn 1 là xấu; cả hai đều lấy EV làm tử số."
  },
  {
    id: "R05", domain: "process", topic: "Dự báo chi phí (EAC)",
    q: {
      en: "BAC = $200,000 and CPI = 0.80. The cost variance so far is expected to continue for the rest of the project. What is the EAC?",
      vi: "BAC = 200.000 USD và CPI = 0,80. Chênh lệch chi phí đến nay được cho là sẽ tiếp diễn cho phần còn lại của dự án. EAC là bao nhiêu?"
    },
    opts: [
      { en: "$160,000", vi: "160.000 USD" },
      { en: "$200,000", vi: "200.000 USD" },
      { en: "$225,000", vi: "225.000 USD" },
      { en: "$250,000", vi: "250.000 USD" }
    ],
    a: 3,
    exp: "Đáp án đúng: khi chênh lệch chi phí hiện tại được cho là sẽ tiếp diễn (typical), EAC = BAC / CPI = 200.000 / 0,80 = 250.000. 160.000 là BAC × CPI (nhầm phép nhân). 200.000 chỉ là BAC, không phản ánh hiệu suất thực tế. 225.000 không có cơ sở tính từ dữ kiện."
  },
  {
    id: "R06", domain: "process", topic: "Đường găng và float",
    q: {
      en: "Activity A (3 days) must finish before both B (5 days) and C (4 days) can start. Both B and C must finish before D (2 days) can start. What is the total float of activity C?",
      vi: "Hoạt động A (3 ngày) phải xong trước khi B (5 ngày) và C (4 ngày) bắt đầu. Cả B và C phải xong trước khi D (2 ngày) bắt đầu. Float tổng của hoạt động C là bao nhiêu?"
    },
    opts: [
      { en: "0 days", vi: "0 ngày" },
      { en: "1 day", vi: "1 ngày" },
      { en: "2 days", vi: "2 ngày" },
      { en: "4 days", vi: "4 ngày" }
    ],
    a: 1,
    exp: "Đáp án đúng: đường A-B-D = 3 + 5 + 2 = 10 ngày (đường găng). Đường A-C-D = 3 + 4 + 2 = 9 ngày. Hoạt động C có thể trễ tối đa 10 - 9 = 1 ngày mà không làm trễ dự án, nên float tổng = 1 ngày. Hoạt động trên đường găng (ở đây là B) có float bằng 0."
  },
  {
    id: "R07", domain: "process", topic: "Kênh giao tiếp",
    q: {
      en: "A team has 6 members including the project manager. Three more people join, bringing the team to 9. How many NEW communication channels are added?",
      vi: "Một nhóm có 6 thành viên gồm cả PM. Thêm 3 người, nhóm thành 9 người. Có thêm bao nhiêu kênh giao tiếp MỚI?"
    },
    opts: [
      { en: "15", vi: "15" },
      { en: "36", vi: "36" },
      { en: "3", vi: "3" },
      { en: "21", vi: "21" }
    ],
    a: 3,
    exp: "Đáp án đúng: số kênh = n(n-1)/2. Với 6 người: 6×5/2 = 15 kênh. Với 9 người: 9×8/2 = 36 kênh. Số kênh tăng thêm = 36 - 15 = 21. Hai số 15 và 36 là số kênh trước và sau, không phải phần tăng thêm."
  },
  {
    id: "R08", domain: "process", topic: "Scrum: Product Backlog",
    q: {
      en: "In Scrum, the developers want to start with technical refactoring, but the Product Owner wants customer-visible features first. Who has the final say on the order of the Product Backlog?",
      vi: "Trong Scrum, nhóm phát triển muốn làm tái cấu trúc kỹ thuật trước, còn Product Owner muốn làm các tính năng khách hàng nhìn thấy trước. Ai có quyết định cuối cùng về thứ tự Product Backlog?"
    },
    opts: [
      { en: "The Scrum Master, because the role protects the team's process", vi: "Scrum Master, vì vai trò này bảo vệ quy trình của nhóm" },
      { en: "The Product Owner, after considering the developers' input", vi: "Product Owner, sau khi cân nhắc ý kiến của nhóm phát triển" },
      { en: "The developers, because they know the technical constraints best", vi: "Nhóm phát triển, vì họ hiểu rõ nhất các ràng buộc kỹ thuật" },
      { en: "The project sponsor, because the sponsor funds the whole project", vi: "Nhà tài trợ dự án, vì nhà tài trợ cấp vốn cho cả dự án" }
    ],
    a: 1,
    exp: "Đáp án đúng: Product Owner chịu trách nhiệm cuối cùng về thứ tự ưu tiên Product Backlog, nhưng nên lắng nghe nhóm phát triển (ví dụ về nợ kỹ thuật). Scrum Master hỗ trợ quy trình chứ không quyết định ưu tiên. Nhóm phát triển quyết định cách thực hiện và khối lượng làm trong Sprint."
  },
  {
    id: "R09", domain: "process", topic: "Agile: Velocity",
    q: {
      en: "A team's last three sprint velocities were 18, 22 and 20 story points. 100 story points remain in the backlog and sprints last two weeks. About how long will the remaining work take, assuming velocity stays stable?",
      vi: "Velocity ba sprint gần nhất của một nhóm là 18, 22 và 20 story point. Backlog còn 100 story point và mỗi sprint kéo dài hai tuần. Với velocity ổn định, phần việc còn lại mất khoảng bao lâu?"
    },
    opts: [
      { en: "About 5 weeks", vi: "Khoảng 5 tuần" },
      { en: "About 20 weeks", vi: "Khoảng 20 tuần" },
      { en: "About 10 weeks", vi: "Khoảng 10 tuần" },
      { en: "About 2 weeks", vi: "Khoảng 2 tuần" }
    ],
    a: 2,
    exp: "Đáp án đúng: velocity trung bình = (18 + 22 + 20) / 3 = 20 điểm mỗi sprint. 100 / 20 = 5 sprint. Mỗi sprint 2 tuần nên khoảng 10 tuần. Đáp án 5 tuần là nhầm số sprint thành số tuần."
  },
  {
    id: "R10", domain: "process", topic: "Quản lý phạm vi",
    q: {
      en: "A developer adds extra features that the customer did not request because they will 'delight' the customer. What is the BEST response?",
      vi: "Một lập trình viên thêm các tính năng khách hàng không yêu cầu vì nghĩ sẽ làm khách hàng 'thích thú'. Cách phản hồi tốt nhất là gì?"
    },
    opts: [
      { en: "Stop the extra work and deliver the approved scope; any addition must go through change control.", vi: "Dừng phần việc thêm và giao đúng phạm vi đã duyệt; mọi bổ sung phải qua kiểm soát thay đổi." },
      { en: "Allow it because it increases customer satisfaction and shows the team's commitment.", vi: "Cho phép vì làm tăng sự hài lòng của khách hàng và thể hiện cam kết của nhóm." },
      { en: "Allow it as long as the extra work stays within the existing budget and schedule.", vi: "Cho phép miễn là công việc thêm nằm trong ngân sách và tiến độ hiện có." },
      { en: "Hide the extra features until the final demonstration to surprise the customer.", vi: "Giấu các tính năng thêm đến buổi demo cuối để gây bất ngờ cho khách hàng." }
    ],
    a: 0,
    exp: "Đáp án đúng: đây là gold plating, tức thêm tính năng ngoài phạm vi. Nó làm tăng rủi ro, chi phí, công kiểm thử và bảo trì. Muốn thêm phải qua kiểm soát thay đổi. Dù khách có thể vui hay công việc nằm trong ngân sách, đó vẫn là thay đổi chưa được duyệt. Giấu tính năng là thiếu minh bạch."
  },
  {
    id: "R11", domain: "process", topic: "Mua sắm: loại hợp đồng",
    q: {
      en: "The requirements are unclear and likely to change. The buyer wants flexibility to adjust scope as work proceeds. Which contract type is MOST appropriate?",
      vi: "Yêu cầu chưa rõ và có thể thay đổi. Bên mua muốn linh hoạt điều chỉnh phạm vi trong quá trình làm. Loại hợp đồng nào phù hợp NHẤT?"
    },
    opts: [
      { en: "Firm Fixed Price (FFP)", vi: "Giá cố định trọn gói (FFP)" },
      { en: "Fixed Price Incentive Fee (FPIF)", vi: "Giá cố định có thưởng khuyến khích (FPIF)" },
      { en: "Fixed Price with Economic Price Adjustment (FP-EPA)", vi: "Giá cố định có điều chỉnh giá theo kinh tế (FP-EPA)" },
      { en: "Time and Materials (T&M)", vi: "Theo thời gian và vật tư (T&M)" }
    ],
    a: 3,
    exp: "Đáp án đúng: T&M phù hợp khi phạm vi chưa rõ và cần linh hoạt: bên mua trả theo giờ công và vật tư thực tế. FFP và FPIF cần phạm vi xác định rõ; nếu không, bên bán sẽ nâng giá để bù rủi ro hoặc tranh chấp mỗi khi có thay đổi. FP-EPA dùng cho hợp đồng dài hạn để điều chỉnh theo lạm phát, không giải quyết yêu cầu mơ hồ. Lưu ý: T&M cần giám sát chặt để chi phí không phình ra."
  },
  {
    id: "R12", domain: "process", topic: "Kiểm soát chất lượng",
    q: {
      en: "On a control chart, seven consecutive data points fall on the same side of the mean, although all are within the control limits. What should you do?",
      vi: "Trên biểu đồ kiểm soát, bảy điểm dữ liệu liên tiếp nằm cùng một phía đường trung bình, dù tất cả vẫn trong giới hạn kiểm soát. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Investigate the process for an assignable cause.", vi: "Điều tra quá trình để tìm nguyên nhân gán được (assignable cause)." },
      { en: "Ignore it, since all points are within the control limits.", vi: "Bỏ qua vì tất cả điểm đều trong giới hạn kiểm soát." },
      { en: "Widen the control limits.", vi: "Nới rộng giới hạn kiểm soát." },
      { en: "Stop the project immediately.", vi: "Dừng dự án ngay lập tức." }
    ],
    a: 0,
    exp: "Đáp án đúng: quy tắc bảy (rule of seven): bảy điểm liên tiếp cùng một phía đường trung bình cho thấy quá trình không còn ngẫu nhiên dù chưa vượt giới hạn, cần điều tra nguyên nhân gán được. Bỏ qua sẽ bỏ lỡ cảnh báo sớm. Nới rộng giới hạn làm che giấu vấn đề. Dừng dự án là phản ứng thái quá."
  },
  {
    id: "R13", domain: "process", topic: "Khởi động dự án",
    q: {
      en: "A new project manager starts a project but has no written authority to assign resources or spend the budget. Which document should have given this authority?",
      vi: "Một PM mới nhận dự án nhưng không có văn bản trao quyền phân bổ nguồn lực hay chi ngân sách. Tài liệu nào lẽ ra phải trao quyền này?"
    },
    opts: [
      { en: "Project management plan", vi: "Kế hoạch quản lý dự án" },
      { en: "Project scope statement", vi: "Tuyên bố phạm vi dự án" },
      { en: "Project charter", vi: "Điều lệ dự án (project charter)" },
      { en: "Business case", vi: "Business case (luận chứng kinh doanh)" }
    ],
    a: 2,
    exp: "Đáp án đúng: project charter chính thức cho phép dự án tồn tại và trao cho PM quyền sử dụng nguồn lực của tổ chức; do nhà tài trợ hoặc người khởi xướng ban hành. Kế hoạch quản lý dự án và tuyên bố phạm vi được lập sau đó. Business case giải thích lý do kinh doanh nhưng không trao quyền cho PM."
  },
  {
    id: "R14", domain: "process", topic: "Đóng dự án",
    q: {
      en: "The sponsor terminates the project early because of a funding cut. What should the project manager do?",
      vi: "Nhà tài trợ chấm dứt dự án sớm vì bị cắt kinh phí. PM nên làm gì?"
    },
    opts: [
      { en: "Skip closure activities, because the project is incomplete and cannot be formally closed.", vi: "Bỏ qua các hoạt động đóng dự án vì dự án chưa hoàn thành nên không thể đóng chính thức." },
      { en: "Perform closure: document the termination reason and lessons learned, archive records, release resources.", vi: "Thực hiện đóng dự án: ghi nhận lý do chấm dứt và bài học, lưu trữ hồ sơ, giải phóng nguồn lực." },
      { en: "Continue work informally with a minimal team until the funding is restored.", vi: "Tiếp tục làm không chính thức với nhóm tối thiểu cho đến khi có lại kinh phí." },
      { en: "Hand all deliverables to the customer without documentation or any formal closure.", vi: "Bàn giao mọi sản phẩm cho khách hàng mà không có tài liệu hay đóng dự án chính thức." }
    ],
    a: 1,
    exp: "Đáp án đúng: dù dự án kết thúc sớm vẫn phải đóng dự án: ghi nhận lý do chấm dứt, bài học kinh nghiệm, lưu trữ hồ sơ, giải phóng nguồn lực và thông báo các bên liên quan. Bỏ qua đóng dự án làm mất tri thức và để lại rủi ro pháp lý. Tiếp tục khi không có ngân sách là sai. Bàn giao không tài liệu gây rắc rối về sau."
  },
  {
    id: "R15", domain: "process", topic: "Rủi ro đã xảy ra",
    q: {
      en: "A risk identified in the risk register has now occurred: a key server failed. A contingency plan exists. What should you do NEXT?",
      vi: "Một rủi ro đã nhận diện trong sổ rủi ro nay đã xảy ra: máy chủ quan trọng bị hỏng. Đã có kế hoạch dự phòng. Bước tiếp theo nên làm gì?"
    },
    opts: [
      { en: "Implement the contingency response plan and update the issue log and risk register.", vi: "Thực hiện kế hoạch ứng phó dự phòng và cập nhật nhật ký vấn đề, sổ rủi ro." },
      { en: "Add the event as a brand-new risk and analyze it from scratch before taking any action.", vi: "Thêm sự kiện như một rủi ro hoàn toàn mới và phân tích lại từ đầu trước khi hành động." },
      { en: "Ask the sponsor to release the management reserve before doing anything else about the failure.", vi: "Xin nhà tài trợ giải ngân quỹ quản lý trước khi làm bất cứ việc gì khác về sự cố." },
      { en: "Wait for the next scheduled risk review meeting and then decide how to respond.", vi: "Chờ buổi rà soát rủi ro định kỳ tiếp theo rồi mới quyết định cách ứng phó." }
    ],
    a: 0,
    exp: "Đáp án đúng: khi rủi ro đã xảy ra nó trở thành vấn đề (issue); đã có kế hoạch dự phòng thì thực hiện ngay và cập nhật nhật ký vấn đề, sổ rủi ro. Phân tích lại từ đầu là lãng phí vì rủi ro đã được nhận diện. Quỹ dự phòng (contingency reserve) thuộc quyền PM; quỹ quản lý (management reserve) mới cần phê duyệt. Chờ họp định kỳ là quá chậm."
  },

  // ===================== BUSINESS ENVIRONMENT =====================
  {
    id: "B01", domain: "business", topic: "Tuân thủ quy định",
    q: {
      en: "Midway through the project, a new data-privacy regulation is issued that affects the deliverables. What should you do?",
      vi: "Giữa chừng dự án, một quy định mới về bảo vệ dữ liệu cá nhân được ban hành và ảnh hưởng đến sản phẩm bàn giao. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Assess the impact on scope, schedule and cost, identify the requirements, and raise a change request.", vi: "Đánh giá tác động đến phạm vi, tiến độ, chi phí, xác định yêu cầu và lập yêu cầu thay đổi." },
      { en: "Ignore it until after go-live, when the effect of the regulation on the business is clearer.", vi: "Bỏ qua cho đến sau khi vận hành, khi ảnh hưởng của quy định đến hoạt động rõ ràng hơn." },
      { en: "Tell the customer that compliance is their responsibility alone, since the contract does not mention it.", vi: "Nói với khách hàng rằng tuân thủ hoàn toàn là trách nhiệm của họ vì hợp đồng không đề cập." },
      { en: "Delay the compliance work until the final phase, once the other deliverables are stable.", vi: "Dời việc tuân thủ đến giai đoạn cuối, khi các sản phẩm khác đã ổn định." }
    ],
    a: 0,
    exp: "Đáp án đúng: tuân thủ quy định là yêu cầu bắt buộc: đánh giá tác động, xác định yêu cầu tuân thủ và đưa vào kiểm soát thay đổi. Bỏ qua hoặc dời lại gây rủi ro pháp lý, bị phạt và phải làm lại. Đẩy hết trách nhiệm cho khách hàng không thể hiện trách nhiệm nghề nghiệp của PM."
  },
  {
    id: "B02", domain: "business", topic: "Lợi ích kinh doanh",
    q: {
      en: "The project is on schedule and on budget, but market conditions have changed so that the benefits in the business case are no longer achievable. What should you do?",
      vi: "Dự án đúng tiến độ và đúng ngân sách, nhưng thị trường thay đổi khiến lợi ích trong business case không còn khả thi. Anh/chị nên làm gì?"
    },
    opts: [
      { en: "Continue as planned, because the project is meeting its schedule and cost targets and the team is motivated.", vi: "Tiếp tục như kế hoạch vì dự án đạt mục tiêu tiến độ, chi phí và nhóm đang có động lực." },
      { en: "Report to the sponsor and recommend reassessing the business case to decide whether to continue, change or stop.", vi: "Báo cáo nhà tài trợ và đề xuất đánh giá lại business case để quyết định tiếp tục, thay đổi hay dừng." },
      { en: "Quietly reduce the project scope to save costs and bring the spending in line with the lower benefits.", vi: "Lặng lẽ cắt giảm phạm vi để tiết kiệm chi phí cho khớp với lợi ích thấp hơn." },
      { en: "Cancel the project yourself, because the benefits are gone, and inform the sponsor afterwards.", vi: "Tự mình hủy dự án vì lợi ích đã mất, rồi báo nhà tài trợ sau." }
    ],
    a: 1,
    exp: "Đáp án đúng: thành công của dự án đo cả bằng giá trị và lợi ích kinh doanh, không chỉ tiến độ và chi phí. Khi lợi ích không còn khả thi, PM báo nhà tài trợ và đề xuất đánh giá lại business case (tiếp tục, thay đổi hoặc dừng). Tiếp tục như cũ lãng phí nguồn lực. Tự cắt phạm vi hoặc tự hủy dự án là vượt thẩm quyền."
  },

  // ===================== PEOPLE (đợt 2) =====================
  {
    id: "P14", domain: "people", topic: "Ra quyết định nhóm",
    q: {
      en: "A project team must select one of three software tools. Opinions are split, there is no deadline pressure, and the PM wants strong team commitment to the outcome. What is the BEST way to decide?",
      vi: "Nhóm dự án phải chọn một trong ba công cụ phần mềm. Ý kiến chia rẽ, không bị áp lực thời hạn, và PM muốn cả nhóm cam kết mạnh với kết quả. Cách quyết định tốt nhất là gì?"
    },
    opts: [
      { en: "The PM picks the tool that seems best based on past experience and announces the decision to the team.", vi: "PM chọn công cụ có vẻ tốt nhất dựa trên kinh nghiệm trước đây rồi thông báo cho nhóm." },
      { en: "Agree on evaluation criteria with the team, score each option together, and work toward consensus.", vi: "Thống nhất tiêu chí đánh giá với nhóm, cùng chấm điểm từng phương án và hướng tới đồng thuận." },
      { en: "Take a quick majority vote and move on, regardless of the minority's concerns, to save time.", vi: "Biểu quyết đa số nhanh rồi đi tiếp, bỏ qua lo ngại của thiểu số, để tiết kiệm thời gian." },
      { en: "Ask the sponsor to choose the tool, since the team has been unable to agree among themselves.", vi: "Nhờ nhà tài trợ chọn công cụ vì nhóm không thể tự thống nhất với nhau." }
    ],
    a: 1,
    exp: "Đáp án đúng: khi có thời gian và cần sự cam kết, các tiêu chí rõ ràng được thống nhất trước (phân tích quyết định đa tiêu chí) cùng việc hướng tới đồng thuận giúp quyết định khách quan và cả nhóm ủng hộ. PM tự chọn (độc đoán) nhanh nhưng giảm cam kết. Biểu quyết đa số khiến thiểu số thấy bị bỏ qua, làm yếu cam kết khi triển khai. Đẩy lên nhà tài trợ là không cần thiết vì đây là quyết định nhóm có thể tự giải quyết."
  },
  {
    id: "P15", domain: "people", topic: "Động lực (Herzberg)",
    q: {
      en: "A team is paid competitively and has good working conditions, yet members seem unmotivated. They say their work is routine and rarely recognised. According to Herzberg's theory, which action is MOST likely to increase their motivation?",
      vi: "Nhóm được trả lương cạnh tranh và điều kiện làm việc tốt, nhưng các thành viên vẫn thiếu động lực. Họ nói công việc nhàm chán và ít được ghi nhận. Theo thuyết của Herzberg, hành động nào nhiều khả năng tăng động lực nhất?"
    },
    opts: [
      { en: "Increase everyone's salary by a further 5% to show that the team's work is valued.", vi: "Tăng thêm 5% lương cho mọi người để cho thấy công việc của nhóm được trân trọng." },
      { en: "Upgrade the office furniture and equipment to make the working environment more comfortable.", vi: "Nâng cấp bàn ghế và thiết bị văn phòng để môi trường làm việc thoải mái hơn." },
      { en: "Offer more challenging assignments, public recognition, and clear opportunities for growth.", vi: "Giao việc thử thách hơn, ghi nhận công khai thành tích và tạo cơ hội phát triển rõ ràng." },
      { en: "Introduce stricter attendance policies so that working hours are followed more consistently.", vi: "Áp dụng chính sách chấm công chặt hơn để giờ làm việc được tuân thủ đều đặn hơn." }
    ],
    a: 2,
    exp: "Đáp án đúng: theo Herzberg, yếu tố duy trì (hygiene) như lương, điều kiện làm việc, chính sách công ty chỉ ngăn sự bất mãn chứ không tạo động lực. Yếu tố động viên (motivators) như công việc thử thách, được ghi nhận, cơ hội phát triển và trách nhiệm mới tạo động lực thật sự. Tăng lương, nâng cấp thiết bị và siết chính sách đều là yếu tố duy trì; riêng siết chấm công còn có thể làm tăng bất mãn."
  },
  {
    id: "P16", domain: "people", topic: "Nhóm đa văn hóa",
    q: {
      en: "In a multicultural team, a member from a high-context culture rarely speaks during video meetings. A colleague suggests she is disengaged. What should the PM do FIRST?",
      vi: "Trong nhóm đa văn hóa, một thành viên đến từ nền văn hóa ngữ cảnh cao hiếm khi phát biểu trong cuộc họp video. Một đồng nghiệp cho rằng cô không tích cực. PM nên làm gì ĐẦU TIÊN?"
    },
    opts: [
      { en: "Require every member to speak at least three times per meeting so that participation is visible to everyone.", vi: "Yêu cầu mỗi thành viên phát biểu ít nhất ba lần mỗi cuộc họp để mức tham gia ai cũng thấy rõ." },
      { en: "Check in privately to understand her preferences and offer other ways to contribute, such as written input.", vi: "Trao đổi riêng để hiểu mong muốn của cô và tạo thêm cách đóng góp khác, như gửi ý kiến bằng văn bản." },
      { en: "Record a comment about low participation in her performance file as a basis for later feedback.", vi: "Ghi nhận xét về mức tham gia thấp vào hồ sơ đánh giá của cô làm cơ sở cho phản hồi sau này." },
      { en: "Ignore it, because participation styles are cultural and cannot be changed by the project manager.", vi: "Bỏ qua vì phong cách tham gia mang tính văn hóa và PM không thể thay đổi." }
    ],
    a: 1,
    exp: "Đáp án đúng: cần có nhận thức văn hóa (cultural awareness) và không suy diễn im lặng là thiếu gắn kết. Tìm hiểu riêng và điều chỉnh cách tương tác (kênh bằng văn bản, thời gian chuẩn bị) giúp mọi người đóng góp được. Ép số lần phát biểu bỏ qua khác biệt văn hóa. Ghi vào hồ sơ là kết luận vội, chưa tìm hiểu nguyên nhân. Bỏ qua làm mất những ý kiến có giá trị."
  },
  {
    id: "P17", domain: "people", topic: "Kháng cự thay đổi",
    q: {
      en: "Two weeks before go-live of a new order system, the PM learns that many users resist it because they do not understand why it is needed. What is the BEST action?",
      vi: "Hai tuần trước khi vận hành hệ thống đặt hàng mới, PM biết nhiều người dùng phản đối vì không hiểu vì sao cần hệ thống này. Hành động tốt nhất là gì?"
    },
    opts: [
      { en: "Mandate use of the system from go-live day and record any non-compliance in performance reviews.", vi: "Bắt buộc dùng hệ thống ngay từ ngày vận hành và ghi mọi trường hợp không tuân thủ vào đánh giá." },
      { en: "Postpone go-live indefinitely until every user says they are happy with the change and has no remaining concerns.", vi: "Hoãn vận hành vô thời hạn cho đến khi mọi người dùng đều nói hài lòng và không còn lo ngại." },
      { en: "Replace the resistant users with people from another department who are open to the new system.", vi: "Thay những người dùng phản đối bằng nhân sự phòng khác sẵn sàng đón nhận hệ thống mới." },
      { en: "Explain the reasons and benefits, involve influential users in the rollout, and provide training and support.", vi: "Giải thích lý do và lợi ích, mời người dùng có ảnh hưởng tham gia triển khai, đồng thời đào tạo và hỗ trợ." }
    ],
    a: 3,
    exp: "Đáp án đúng: kháng cự thường xuất phát từ việc thiếu hiểu biết, nên cần truyền thông rõ nhu cầu và lợi ích, huy động người có ảnh hưởng, rồi đào tạo và hỗ trợ (giúp người dùng hiểu, muốn và biết cách thay đổi). Bắt buộc chỉ tạo ra tuân thủ gượng ép, dễ phát sinh phản kháng ngầm. Hoãn đến khi ai cũng hài lòng là không thực tế. Thay người là cực đoan và không giải quyết nguyên nhân."
  },
  {
    id: "P18", domain: "people", topic: "Ủy quyền",
    q: {
      en: "A PM reviews every detail of her team members' work and often redoes it. Members say they feel micromanaged, and the PM herself is overloaded. What should she do?",
      vi: "Một PM rà soát từng chi tiết công việc của thành viên và thường làm lại. Các thành viên nói họ bị kiểm soát quá chi tiết, còn bản thân PM thì quá tải. Cô nên làm gì?"
    },
    opts: [
      { en: "Delegate work with clear expectations, authority and agreed checkpoints, then trust the team.", vi: "Ủy quyền công việc kèm kỳ vọng rõ, thẩm quyền và các mốc kiểm tra đã thống nhất, rồi tin tưởng nhóm." },
      { en: "Keep reviewing everything until the project ends, to protect quality and avoid further rework.", vi: "Tiếp tục rà soát mọi thứ đến khi kết thúc dự án để bảo vệ chất lượng và tránh làm lại." },
      { en: "Ask the team to send every draft for her approval before they start any work on a deliverable.", vi: "Yêu cầu nhóm gửi mọi bản nháp để cô duyệt trước khi bắt tay làm bất kỳ sản phẩm nào." },
      { en: "Take on all the difficult tasks herself so the team is not exposed to risk and pressure.", vi: "Tự nhận hết các việc khó để nhóm không phải chịu rủi ro và áp lực." }
    ],
    a: 0,
    exp: "Đáp án đúng: ủy quyền hiệu quả gồm kỳ vọng rõ ràng, trao đủ thẩm quyền và thống nhất mốc kiểm tra, sau đó tin tưởng nhóm. Cách này giảm tải cho PM và tăng động lực cho thành viên. Tiếp tục rà soát mọi thứ hoặc bắt duyệt từng bản nháp là kiểm soát quá chi tiết (micromanagement). Tự nhận việc khó làm PM quá tải hơn và làm giảm cơ hội phát triển của nhóm."
  },
  {
    id: "P19", domain: "people", topic: "Quà tặng và xung đột lợi ích",
    q: {
      en: "During vendor evaluation, one bidder offers the PM tickets to an expensive sporting event. The company has no explicit gift policy. What should the PM do?",
      vi: "Trong lúc đánh giá nhà cung cấp, một nhà thầu tặng PM vé xem một sự kiện thể thao đắt tiền. Công ty chưa có chính sách quà tặng cụ thể. PM nên làm gì?"
    },
    opts: [
      { en: "Accept the tickets, since no policy forbids it and the offer is clearly meant as hospitality.", vi: "Nhận vé vì không có quy định nào cấm và lời mời rõ ràng chỉ là sự hiếu khách." },
      { en: "Accept the tickets and share them with the whole team, so that nobody feels the PM benefits personally from the offer.", vi: "Nhận vé rồi chia cho cả nhóm, để không ai cảm thấy PM được lợi riêng từ lời mời." },
      { en: "Decline politely and disclose the offer to the sponsor or procurement, to avoid a conflict of interest.", vi: "Từ chối lịch sự và báo việc được tặng cho nhà tài trợ hoặc bộ phận mua sắm để tránh xung đột lợi ích." },
      { en: "Accept the tickets only after the contract has been awarded, so the evaluation is not influenced.", vi: "Chỉ nhận vé sau khi hợp đồng đã được trao, để việc đánh giá không bị ảnh hưởng." }
    ],
    a: 2,
    exp: "Đáp án đúng: quy tắc ứng xử của PMI yêu cầu trung thực, công bằng và tránh cả xung đột lợi ích thực lẫn bị nhìn nhận là có xung đột. Dù công ty chưa có chính sách cụ thể, nhận quà từ nhà thầu đang dự thầu vẫn làm hỏng tính khách quan của quá trình chọn thầu. Từ chối và công khai là cách minh bạch. Chia cho nhóm không xóa được xung đột lợi ích. Nhận sau khi trao thầu vẫn có thể bị hiểu là phần thưởng cho kết quả."
  },
  {
    id: "P20", domain: "people", topic: "Phản hồi cho thành viên",
    q: {
      en: "A team member has missed his last three deadlines, and other members are starting to complain. What is the MOST appropriate first step?",
      vi: "Một thành viên đã trễ ba hạn gần nhất và các thành viên khác bắt đầu phàn nàn. Bước đầu tiên phù hợp nhất là gì?"
    },
    opts: [
      { en: "Remove him from the team immediately and ask the functional manager for a replacement.", vi: "Loại anh ấy khỏi nhóm ngay lập tức và xin quản lý chức năng người thay thế." },
      { en: "Raise the problem in the next team meeting so that everyone is aware and the pressure helps him improve.", vi: "Nêu vấn đề trong cuộc họp nhóm kế tiếp để mọi người cùng biết và áp lực giúp anh ấy cải thiện." },
      { en: "Email his functional manager describing the problem and ask for formal action to be taken.", vi: "Gửi email cho quản lý chức năng của anh ấy mô tả vấn đề và đề nghị xử lý chính thức." },
      { en: "Meet him privately, give specific feedback, explore the causes, and agree on actions.", vi: "Gặp riêng, phản hồi cụ thể, tìm hiểu nguyên nhân và thống nhất hành động." }
    ],
    a: 3,
    exp: "Đáp án đúng: phản hồi kịp thời, cụ thể và riêng tư, kèm tìm hiểu nguyên nhân (quá tải, thiếu kỹ năng, vấn đề cá nhân, yêu cầu mơ hồ) rồi cùng thống nhất hành động. Loại khỏi nhóm ngay là quá vội khi chưa hiểu nguyên nhân. Nêu trước cả nhóm gây xấu hổ và làm mất niềm tin. Báo ngay cho quản lý chức năng là bước leo thang khi trao đổi trực tiếp không hiệu quả."
  },
  {
    id: "P21", domain: "people", topic: "Nhà tài trợ ít tham gia",
    q: {
      en: "The project sponsor is rarely available, and decisions that only the sponsor can make are being delayed for weeks. What should the PM do?",
      vi: "Nhà tài trợ dự án hiếm khi có mặt, và các quyết định chỉ nhà tài trợ mới đưa ra được bị chậm hàng tuần. PM nên làm gì?"
    },
    opts: [
      { en: "Escalate directly to the CEO to have the sponsor replaced, since the delays are hurting the project.", vi: "Báo thẳng lên CEO để thay nhà tài trợ vì các chậm trễ đang làm hại dự án." },
      { en: "Make the decisions without the sponsor and inform them afterwards, to keep the project moving.", vi: "Tự đưa ra các quyết định mà không có nhà tài trợ rồi báo sau, để dự án không dừng lại." },
      { en: "Meet the sponsor to clarify the decisions needed and agree on an engagement cadence or delegated decision rights.", vi: "Gặp nhà tài trợ để làm rõ các quyết định cần thiết, thống nhất nhịp làm việc hoặc quyền ra quyết định được ủy quyền." },
      { en: "Record the delays as a risk in the risk register and wait until the sponsor is available again.", vi: "Ghi nhận việc chậm trễ như một rủi ro trong sổ rủi ro và chờ đến khi nhà tài trợ rảnh." }
    ],
    a: 2,
    exp: "Đáp án đúng: trao đổi trực tiếp để thống nhất kỳ vọng về vai trò, những quyết định cần đưa ra, nhịp họp hoặc người được ủy quyền thay. Báo thẳng lên CEO bỏ qua bước trao đổi và làm hỏng quan hệ. Tự quyết định vượt thẩm quyền của PM. Ghi vào sổ rủi ro là sai vì việc chậm trễ đã xảy ra, đây là vấn đề (issue) cần xử lý ngay, không phải rủi ro tương lai."
  },
  {
    id: "P22", domain: "people", topic: "Xây dựng niềm tin",
    q: {
      en: "A newly formed virtual team has members who have never worked together. Which approach BEST builds trust early?",
      vi: "Một nhóm ảo mới thành lập có các thành viên chưa từng làm việc cùng nhau. Cách nào xây dựng niềm tin sớm tốt nhất?"
    },
    opts: [
      { en: "Assign fully separate tasks so that members do not depend on each other and conflicts cannot arise in the early weeks.", vi: "Giao các việc hoàn toàn tách biệt để thành viên không phụ thuộc nhau và không thể có xung đột trong những tuần đầu." },
      { en: "Create a team charter together, share information openly, keep commitments, and allow informal interaction.", vi: "Cùng xây dựng điều lệ nhóm, chia sẻ thông tin cởi mở, giữ lời cam kết và cho phép giao lưu thân mật." },
      { en: "Monitor each member's online activity closely to ensure accountability and spot any problems early.", vi: "Theo dõi sát hoạt động trực tuyến của từng người để đảm bảo trách nhiệm và phát hiện sớm vấn đề." },
      { en: "Wait until the first milestone is delivered before any social activity, so work comes first.", vi: "Chờ đến khi hoàn thành mốc đầu tiên rồi mới có hoạt động giao lưu, để công việc đi trước." }
    ],
    a: 1,
    exp: "Đáp án đúng: niềm tin hình thành từ sự minh bạch, nhất quán giữa lời nói và việc làm, quy tắc chung do chính nhóm xây dựng và những tương tác thân mật, nhất là khi làm việc từ xa. Tách việc hoàn toàn làm nhóm khó hợp tác. Giám sát từng hoạt động thể hiện sự thiếu tin tưởng. Hoãn giao lưu đến sau mốc đầu làm nhóm hình thành chậm."
  },
  {
    id: "P23", domain: "people", topic: "Nhóm nhiều múi giờ",
    q: {
      en: "A team is spread across three time zones, with only a one-hour window of overlapping working hours. Which approach is MOST appropriate?",
      vi: "Một nhóm trải trên ba múi giờ, chỉ có một giờ làm việc trùng nhau. Cách nào phù hợp nhất?"
    },
    opts: [
      { en: "Rotate meeting times to share the inconvenience, record meetings, and use asynchronous updates for non-urgent items.", vi: "Luân phiên giờ họp để chia đều sự bất tiện, ghi hình cuộc họp và dùng cập nhật không đồng thời cho việc không gấp." },
      { en: "Always hold meetings during the headquarters' working hours, since it is the project's central office.", vi: "Luôn họp theo giờ làm việc của trụ sở vì đó là văn phòng trung tâm của dự án." },
      { en: "Ask all team members to relocate to the headquarters' time zone so they can work the same hours.", vi: "Yêu cầu mọi thành viên chuyển sang múi giờ của trụ sở để làm việc cùng giờ." },
      { en: "Cancel regular meetings and rely only on email, with written status reports from each region.", vi: "Hủy các cuộc họp định kỳ và chỉ dùng email, kèm báo cáo tình hình bằng văn bản từ mỗi vùng." }
    ],
    a: 0,
    exp: "Đáp án đúng: luân phiên giờ họp để chia đều sự bất tiện, ghi hình cho người vắng mặt và dùng giao tiếp không đồng thời (asynchronous) cho việc không gấp là cách công bằng và thực tế. Luôn theo giờ trụ sở gây bất công và giảm động lực của vùng khác. Yêu cầu chuyển múi giờ là phi thực tế. Chỉ dùng email làm mất sự phối hợp và gắn kết của nhóm."
  },
  {
    id: "P24", domain: "people", topic: "Vai trò Scrum Master",
    q: {
      en: "During a sprint, two developers ask the Scrum Master to decide which of two backlog items is more important. What should the Scrum Master do?",
      vi: "Trong một sprint, hai lập trình viên nhờ Scrum Master quyết định trong hai hạng mục backlog hạng mục nào quan trọng hơn. Scrum Master nên làm gì?"
    },
    opts: [
      { en: "Decide based on technical complexity, since the Scrum Master understands the team's constraints.", vi: "Quyết định dựa trên độ phức tạp kỹ thuật vì Scrum Master hiểu các ràng buộc của nhóm." },
      { en: "Direct them to the Product Owner, who is accountable for ordering the Product Backlog.", vi: "Hướng họ đến Product Owner, người chịu trách nhiệm sắp thứ tự Product Backlog." },
      { en: "Let the developers vote on the two items and implement whichever one wins in this sprint.", vi: "Để các lập trình viên biểu quyết giữa hai hạng mục rồi làm hạng mục thắng trong sprint này." },
      { en: "Ask the sponsor to rank the items, since the sponsor knows the business priorities best.", vi: "Nhờ nhà tài trợ xếp hạng các hạng mục vì nhà tài trợ hiểu rõ nhất ưu tiên kinh doanh." }
    ],
    a: 1,
    exp: "Đáp án đúng: trong Scrum, Product Owner chịu trách nhiệm tối đa hóa giá trị và sắp thứ tự ưu tiên Product Backlog. Scrum Master là người lãnh đạo phục vụ, huấn luyện nhóm và gỡ trở ngại, không quyết định ưu tiên sản phẩm. Quyết định theo độ phức tạp kỹ thuật bỏ qua giá trị kinh doanh. Biểu quyết nội bộ hoặc đẩy lên nhà tài trợ làm lệch vai trò đã xác định."
  },
  {
    id: "P25", domain: "people", topic: "Yêu cầu xung đột giữa các bên",
    q: {
      en: "Two key stakeholders give the team conflicting requirements for the same feature, and each insists that their version is correct. What should the PM do?",
      vi: "Hai bên liên quan chủ chốt đưa ra yêu cầu mâu thuẫn nhau cho cùng một tính năng, và mỗi bên đều khăng khăng mình đúng. PM nên làm gì?"
    },
    opts: [
      { en: "Implement the requirement from the higher-ranking stakeholder, since seniority reflects business authority.", vi: "Thực hiện yêu cầu của bên có chức vụ cao hơn vì chức vụ phản ánh thẩm quyền kinh doanh." },
      { en: "Implement both versions in parallel and let the end users choose between them after release.", vi: "Làm song song cả hai phiên bản rồi để người dùng cuối chọn sau khi phát hành." },
      { en: "Let the team pick whichever option is cheaper and faster to build, and tell both stakeholders.", vi: "Để nhóm chọn phương án rẻ hơn và nhanh làm hơn rồi thông báo cho cả hai bên." },
      { en: "Bring them together, facilitate a discussion against project objectives and value, and document the agreement.", vi: "Họp hai bên, điều phối thảo luận dựa trên mục tiêu và giá trị dự án, rồi ghi lại sự thống nhất." }
    ],
    a: 3,
    exp: "Đáp án đúng: PM đóng vai trò điều phối để các bên cùng đối chiếu yêu cầu với mục tiêu và giá trị của dự án, rồi ghi lại kết quả thống nhất (và truy vết yêu cầu). Chọn theo chức vụ bỏ qua giá trị thực và làm mất lòng bên còn lại. Làm cả hai lãng phí nguồn lực, đẩy quyết định sang người dùng. Chọn theo chi phí rẻ chưa chắc đáp ứng nhu cầu thực."
  },
  {
    id: "P26", domain: "people", topic: "Quyền lực và ảnh hưởng",
    q: {
      en: "A PM in a weak matrix organisation has little formal authority over team members. Which approach is MOST likely to give her lasting influence?",
      vi: "Một PM trong tổ chức ma trận yếu có ít quyền chính thức với các thành viên. Cách nào nhiều khả năng giúp cô có ảnh hưởng bền vững nhất?"
    },
    opts: [
      { en: "Build credibility through expertise and good relationships, and tie the work to shared goals.", vi: "Xây dựng uy tín bằng chuyên môn và quan hệ tốt, đồng thời gắn công việc với mục tiêu chung." },
      { en: "Threaten to report poor performance to functional managers whenever members miss commitments.", vi: "Dọa báo cáo hiệu suất kém lên các quản lý chức năng mỗi khi thành viên lỡ cam kết." },
      { en: "Promise promotions that the PM has no power to grant, in return for extra effort on the project.", vi: "Hứa thăng chức mà PM không có quyền quyết định để đổi lấy sự nỗ lực thêm cho dự án." },
      { en: "Rely on the title written in the project charter and remind members of it when needed.", vi: "Dựa vào chức danh ghi trong điều lệ dự án và nhắc thành viên khi cần." }
    ],
    a: 0,
    exp: "Đáp án đúng: quyền lực chuyên môn (expert) và quyền lực dựa trên uy tín, quan hệ (referent) là nguồn ảnh hưởng bền vững nhất, nhất là khi quyền chính thức hạn chế. Đe dọa (quyền ép buộc) là hình thức kém hiệu quả nhất và làm hỏng quan hệ. Hứa điều không thể thực hiện làm mất uy tín và vi phạm sự trung thực. Chỉ dựa vào chức danh là quyền chính thức, vốn yếu trong ma trận yếu."
  },
  {
    id: "P27", domain: "people", topic: "Lắng nghe tích cực",
    q: {
      en: "A customer representative is upset about missed delivery dates and speaks angrily to the PM. Which response BEST demonstrates active listening?",
      vi: "Đại diện khách hàng bực bội vì trễ hạn giao hàng và nói giọng giận dữ với PM. Phản ứng nào thể hiện lắng nghe tích cực tốt nhất?"
    },
    opts: [
      { en: "Interrupt to explain the reasons for the delays, so that the customer sees the delays were unavoidable.", vi: "Ngắt lời để giải thích lý do chậm trễ, cho khách hàng thấy các chậm trễ là không tránh khỏi." },
      { en: "Stay silent, then send a written summary of the revised schedule instead of discussing it.", vi: "Im lặng, sau đó gửi bản tóm tắt tiến độ điều chỉnh bằng văn bản thay vì trao đổi trực tiếp." },
      { en: "Paraphrase the concerns to confirm understanding, ask clarifying questions, then discuss next steps.", vi: "Diễn đạt lại các mối quan ngại để xác nhận đã hiểu, đặt câu hỏi làm rõ rồi thảo luận bước tiếp theo." },
      { en: "Point out that the customer's own change requests caused the delays and ask for more time.", vi: "Chỉ ra rằng chính các yêu cầu thay đổi của khách hàng gây chậm trễ và xin thêm thời gian." }
    ],
    a: 2,
    exp: "Đáp án đúng: lắng nghe tích cực gồm nghe trọn ý, diễn đạt lại để xác nhận mình hiểu đúng, đặt câu hỏi làm rõ, rồi mới chuyển sang giải pháp. Ngắt lời để giải thích khiến khách hàng thấy không được lắng nghe. Im lặng rồi gửi văn bản là né tránh đối thoại. Đổ lỗi cho khách hàng (dù có thể đúng một phần) làm căng thẳng tăng thêm và không giải quyết vấn đề."
  },
  {
    id: "P28", domain: "people", topic: "Quản lý kỳ vọng khách hàng",
    q: {
      en: "In several sprint reviews, a customer representative asks for new features and expects them in the current sprint. How should the Product Owner respond?",
      vi: "Trong nhiều buổi sprint review, đại diện khách hàng đề nghị tính năng mới và mong có ngay trong sprint hiện tại. Product Owner nên phản hồi thế nào?"
    },
    opts: [
      { en: "Add the requests to the Product Backlog, explain the trade-offs, and prioritise them against existing items.", vi: "Đưa các đề nghị vào Product Backlog, giải thích các đánh đổi và xếp ưu tiên so với hạng mục hiện có." },
      { en: "Add all the requests to the current sprint to keep the customer happy and maintain a good working relationship.", vi: "Đưa mọi đề nghị vào sprint hiện tại để khách hàng hài lòng và giữ quan hệ tốt." },
      { en: "Refuse any new request until the project ends, so the team can protect its sprint commitments.", vi: "Từ chối mọi đề nghị mới cho đến khi dự án kết thúc, để nhóm bảo vệ cam kết sprint." },
      { en: "Ask the developers to work on them informally after hours so the sprint plan stays unchanged.", vi: "Nhờ các lập trình viên làm ngoài giờ một cách không chính thức để kế hoạch sprint không đổi." }
    ],
    a: 0,
    exp: "Đáp án đúng: Product Owner ghi nhận đề nghị vào backlog, giải thích đánh đổi (thêm gì thì phải bỏ hoặc lùi gì) và ưu tiên theo giá trị, giúp quản lý kỳ vọng mà vẫn linh hoạt. Nhét hết vào sprint hiện tại làm phá vỡ cam kết sprint và quá tải nhóm. Từ chối mọi thay đổi trái tinh thần agile. Làm ngoài giờ không chính thức là không bền vững và che giấu năng lực thực của nhóm."
  },
  {
    id: "P29", domain: "people", topic: "Bên liên quan mới xuất hiện",
    q: {
      en: "Midway through the project, a regulatory group that was not previously identified announces that it will review the project's deliverables. What should the PM do?",
      vi: "Giữa chừng dự án, một nhóm quản lý chưa từng được xác định thông báo sẽ thẩm định các sản phẩm bàn giao. PM nên làm gì?"
    },
    opts: [
      { en: "Tell the group that the stakeholder list is closed and that its concerns should go through the sponsor.", vi: "Báo với nhóm rằng danh sách bên liên quan đã chốt và mọi mối quan ngại nên gửi qua nhà tài trợ." },
      { en: "Keep them informed only through the quarterly status report that is sent to all other stakeholders.", vi: "Chỉ thông tin cho họ qua báo cáo tình hình hằng quý gửi cho mọi bên liên quan khác." },
      { en: "Wait to see whether they actually raise any requirements before spending effort on analysing them.", vi: "Chờ xem họ có thực sự đưa ra yêu cầu nào không rồi mới tốn công phân tích." },
      { en: "Analyse their power, interest and expectations, add them to the stakeholder register, and update the engagement plan.", vi: "Phân tích quyền lực, mức quan tâm và kỳ vọng của họ, đưa vào sổ đăng ký bên liên quan và cập nhật kế hoạch gắn kết." }
    ],
    a: 3,
    exp: "Đáp án đúng: nhận diện bên liên quan là việc liên tục suốt dự án. Khi xuất hiện bên mới, PM phân tích, cập nhật sổ đăng ký (stakeholder register) và kế hoạch gắn kết rồi mới gắn kết phù hợp. Coi danh sách là đã đóng bỏ qua một bên có thể ảnh hưởng đến sản phẩm bàn giao. Báo cáo hằng quý quá thưa cho bên có quyền thẩm định. Chờ xem là bị động, rủi ro phát hiện yêu cầu quá muộn."
  },
  {
    id: "P30", domain: "people", topic: "Đạo đức: số liệu sai lệch",
    q: {
      en: "A team member privately admits to the PM that he adjusted some test results to avoid missing a milestone. What should the PM do?",
      vi: "Một thành viên thú nhận riêng với PM rằng anh đã chỉnh một số kết quả kiểm thử để khỏi trễ mốc. PM nên làm gì?"
    },
    opts: [
      { en: "Ignore it, because the milestone was met and the adjusted results were probably very close to the real ones.", vi: "Bỏ qua vì mốc đã đạt và các kết quả đã chỉnh có lẽ rất gần với kết quả thật." },
      { en: "Have the tests redone, correct the records, and report the issue to the sponsor and authorities per policy.", vi: "Cho kiểm thử lại, sửa hồ sơ và báo vấn đề cho nhà tài trợ và cơ quan có thẩm quyền theo chính sách." },
      { en: "Warn the team member firmly in writing and keep the matter confidential within the team.", vi: "Nhắc nhở nghiêm khắc thành viên bằng văn bản và giữ kín vụ việc trong nhóm." },
      { en: "Fix the data quietly and say nothing to anyone, to protect the team and the milestone.", vi: "Lặng lẽ sửa dữ liệu và không nói với ai, để bảo vệ nhóm và mốc tiến độ." }
    ],
    a: 1,
    exp: "Đáp án đúng: quy tắc ứng xử nghề nghiệp của PMI yêu cầu trách nhiệm và trung thực. PM phải đảm bảo sửa lại dữ liệu bằng kiểm thử thật và báo cáo theo chính sách, vì số liệu sai có thể gây hậu quả cho khách hàng. Bỏ qua hoặc giấu kín là đồng lõa với hành vi gian dối. Chỉ nhắc nhở riêng không khắc phục được dữ liệu sai đã được ghi nhận."
  },
  {
    id: "P31", domain: "people", topic: "Điều lệ nhóm và quy tắc chung",
    q: {
      en: "A new team repeatedly starts meetings late, and members talk over each other. What is the BEST long-term solution?",
      vi: "Một nhóm mới thường xuyên họp trễ và các thành viên hay nói chồng lên nhau. Giải pháp lâu dài tốt nhất là gì?"
    },
    opts: [
      { en: "Help the team create ground rules for its team charter, and hold everyone accountable to them.", vi: "Giúp nhóm cùng xây dựng quy tắc làm việc trong điều lệ nhóm và để mọi người cùng chịu trách nhiệm tuân thủ." },
      { en: "Cancel the meetings and send updates by email until the team learns how to behave professionally.", vi: "Hủy các cuộc họp và gửi cập nhật qua email cho đến khi nhóm học được cách cư xử chuyên nghiệp." },
      { en: "Publicly criticise members who arrive late so that the others learn from the example.", vi: "Phê bình công khai những người đến trễ để những người khác rút kinh nghiệm." },
      { en: "Replace the members who are frequently late with people who respect the team's time.", vi: "Thay những thành viên hay đến trễ bằng những người biết tôn trọng thời gian của nhóm." }
    ],
    a: 0,
    exp: "Đáp án đúng: quy tắc chung (ground rules) do chính nhóm xây dựng, ghi trong điều lệ nhóm (team charter), tạo cam kết và chuẩn mực hành vi mà ai cũng có trách nhiệm giữ. Hủy họp làm mất sự phối hợp. Phê bình công khai gây tổn hại quan hệ. Thay người là cực đoan khi chưa có quy tắc nào được thống nhất."
  },
  {
    id: "P32", domain: "people", topic: "Lãnh đạo tình huống",
    q: {
      en: "A team member is highly skilled and highly committed, and has successfully completed similar tasks before. According to situational leadership, which style is MOST appropriate?",
      vi: "Một thành viên vừa có kỹ năng cao vừa cam kết cao, và đã hoàn thành tốt các việc tương tự. Theo lãnh đạo tình huống, phong cách nào phù hợp nhất?"
    },
    opts: [
      { en: "Directing: give detailed instructions and close supervision.", vi: "Chỉ đạo (directing): hướng dẫn chi tiết và giám sát chặt." },
      { en: "Coaching: provide direction and encouragement at the same time.", vi: "Huấn luyện (coaching): vừa định hướng vừa động viên." },
      { en: "Supporting: share decision making and focus on the relationship.", vi: "Hỗ trợ (supporting): cùng ra quyết định và tập trung vào quan hệ." },
      { en: "Delegating: hand over responsibility with limited supervision.", vi: "Ủy quyền (delegating): giao trách nhiệm và giám sát ít." }
    ],
    a: 3,
    exp: "Đáp án đúng: người có năng lực cao và cam kết cao phù hợp phong cách ủy quyền. Chỉ đạo dành cho người ít kinh nghiệm nhưng hăng hái. Huấn luyện dành cho người có chút kinh nghiệm nhưng giảm nhiệt huyết. Hỗ trợ dành cho người có năng lực nhưng cam kết dao động. Dùng chỉ đạo hay huấn luyện cho người đã thành thạo là kiểm soát thừa và dễ làm giảm động lực."
  },
  {
    id: "P33", domain: "people", topic: "Chuyển giao tri thức",
    q: {
      en: "A key team member who holds critical technical knowledge resigns and will leave in three weeks. What should the PM do FIRST?",
      vi: "Một thành viên chủ chốt nắm kiến thức kỹ thuật quan trọng xin nghỉ và sẽ rời đi sau ba tuần. PM nên làm gì ĐẦU TIÊN?"
    },
    opts: [
      { en: "Ask her to leave immediately to avoid disruption and protect the morale of the remaining team.", vi: "Đề nghị cô rời đi ngay để tránh xáo trộn và bảo vệ tinh thần của phần còn lại của nhóm." },
      { en: "Start recruiting a replacement first and deal with knowledge transfer once the new person joins.", vi: "Bắt đầu tuyển người thay trước và chỉ tính chuyện chuyển giao tri thức khi người mới vào." },
      { en: "Arrange knowledge transfer: document what she knows, pair her with a successor, and update resource plans.", vi: "Tổ chức chuyển giao tri thức: ghi lại những gì cô biết, cho người kế nhiệm làm cặp cùng cô và cập nhật kế hoạch nguồn lực." },
      { en: "Ask the sponsor to cancel the work packages that depend on her knowledge until a replacement arrives.", vi: "Đề nghị nhà tài trợ hủy các gói công việc phụ thuộc vào kiến thức của cô cho đến khi có người thay." }
    ],
    a: 2,
    exp: "Đáp án đúng: khi còn thời gian, ưu tiên chuyển giao tri thức (tài liệu hóa, làm cặp, đào tạo người kế nhiệm) và cập nhật kế hoạch nguồn lực để giảm rủi ro mất kiến thức. Cho nghỉ ngay làm mất cơ hội chuyển giao. Tuyển người rồi tính sau thì kiến thức đã ra đi cùng người cũ. Hủy gói công việc là phản ứng quá mức khi chưa thử các biện pháp giảm thiểu."
  },

  // ===================== PROCESS (đợt 2) =====================
  {
    id: "R16", domain: "process", topic: "WBS và quy tắc 100%",
    q: {
      en: "Which statement about the Work Breakdown Structure (WBS) is correct?",
      vi: "Phát biểu nào về Cấu trúc phân rã công việc (WBS) là đúng?"
    },
    opts: [
      { en: "It lists activities in the order they will be performed and shows their dependencies.", vi: "Nó liệt kê các hoạt động theo thứ tự thực hiện và cho thấy sự phụ thuộc giữa chúng." },
      { en: "It includes only the product deliverables, not project management work.", vi: "Nó chỉ gồm các sản phẩm bàn giao, không gồm công việc quản lý dự án." },
      { en: "It shows who is responsible for each deliverable and how long it will take.", vi: "Nó cho biết ai chịu trách nhiệm cho từng sản phẩm bàn giao và mất bao lâu." },
      { en: "It decomposes the total scope so lower levels add up to 100% of the work above them.", vi: "Nó phân rã toàn bộ phạm vi sao cho các cấp thấp cộng lại đủ 100% công việc của cấp trên." }
    ],
    a: 3,
    exp: "Đáp án đúng: WBS tuân theo quy tắc 100%: tổng công việc ở các cấp thấp phải bằng đúng công việc của cấp trên, không thiếu và không thừa, và bao gồm cả công việc quản lý dự án. Việc liệt kê hoạt động theo thứ tự thuộc về danh sách hoạt động và lịch trình. Việc ai chịu trách nhiệm phần nào thuộc về ma trận phân công (RAM/RACI). WBS không loại trừ công việc quản lý dự án."
  },
  {
    id: "R17", domain: "process", topic: "Gói công việc",
    q: {
      en: "In a WBS, what is the lowest level of decomposition, at which cost and duration can be reliably estimated and managed?",
      vi: "Trong WBS, cấp phân rã thấp nhất mà tại đó có thể ước tính và quản lý chi phí, thời gian một cách đáng tin cậy là gì?"
    },
    opts: [
      { en: "Control account", vi: "Tài khoản kiểm soát (control account)" },
      { en: "Work package", vi: "Gói công việc (work package)" },
      { en: "Planning package", vi: "Gói lập kế hoạch (planning package)" },
      { en: "Project phase", vi: "Giai đoạn dự án" }
    ],
    a: 1,
    exp: "Đáp án đúng: gói công việc là thành phần ở cấp thấp nhất của WBS; từ đó xác định các hoạt động để ước tính thời gian và chi phí. Tài khoản kiểm soát là điểm quản lý ở cấp cao hơn, gom một hoặc nhiều gói công việc. Gói lập kế hoạch là phần công việc đã biết nội dung nhưng chưa có hoạt động chi tiết. Giai đoạn dự án là cấp rất cao, chưa đủ chi tiết để ước tính."
  },
  {
    id: "R18", domain: "process", topic: "Ước tính ba điểm (PERT)",
    q: {
      en: "A task has an optimistic estimate of 6 days, a most likely estimate of 9 days, and a pessimistic estimate of 18 days. Using the beta (PERT) distribution, what is the expected duration?",
      vi: "Một công việc có ước tính lạc quan 6 ngày, khả dĩ nhất 9 ngày và bi quan 18 ngày. Dùng phân phối beta (PERT), thời gian kỳ vọng là bao nhiêu?"
    },
    opts: [
      { en: "10 days", vi: "10 ngày" },
      { en: "11 days", vi: "11 ngày" },
      { en: "9 days", vi: "9 ngày" },
      { en: "12 days", vi: "12 ngày" }
    ],
    a: 0,
    exp: "Đáp án đúng: PERT = (O + 4M + P) / 6 = (6 + 36 + 18) / 6 = 60 / 6 = 10 ngày. 11 ngày là kết quả của phân phối tam giác (O + M + P) / 3 = 33 / 3. 9 ngày chỉ là giá trị khả dĩ nhất, bỏ qua rủi ro. 12 ngày là trung điểm của khoảng lạc quan và bi quan (6 + 18) / 2."
  },
  {
    id: "R19", domain: "process", topic: "Bài học kinh nghiệm",
    q: {
      en: "When should a project team capture lessons learned?",
      vi: "Nhóm dự án nên ghi nhận bài học kinh nghiệm vào lúc nào?"
    },
    opts: [
      { en: "Only at project closure, so that the team is not distracted during delivery.", vi: "Chỉ khi đóng dự án, để nhóm không bị phân tán khi đang giao hàng." },
      { en: "Only when a serious failure occurs, once the root cause is known.", vi: "Chỉ khi xảy ra thất bại nghiêm trọng, sau khi đã biết nguyên nhân gốc." },
      { en: "Throughout the project as events occur, and review them regularly with the team.", vi: "Xuyên suốt dự án khi sự việc xảy ra và rà soát định kỳ cùng nhóm." },
      { en: "Only after the customer has formally accepted the final product.", vi: "Chỉ sau khi khách hàng đã chính thức nghiệm thu sản phẩm cuối." }
    ],
    a: 2,
    exp: "Đáp án đúng: bài học kinh nghiệm được ghi vào sổ bài học (lessons learned register) liên tục trong suốt dự án, vì chờ đến cuối thì chi tiết đã bị quên và dự án hiện tại không còn được hưởng lợi. Chỉ ghi khi đóng dự án hoặc khi thất bại bỏ lỡ cả những thành công đáng nhân rộng. Chờ đến sau nghiệm thu là quá muộn và dễ mất thông tin."
  },
  {
    id: "R20", domain: "process", topic: "Quan hệ phụ thuộc: lead và lag",
    q: {
      en: "Activity B can start two days before Activity A finishes. How is this relationship expressed?",
      vi: "Hoạt động B có thể bắt đầu sớm hơn hai ngày trước khi hoạt động A kết thúc. Quan hệ này được biểu diễn thế nào?"
    },
    opts: [
      { en: "Finish-to-start with a two-day lag", vi: "Kết thúc-bắt đầu (FS) với độ trễ (lag) hai ngày" },
      { en: "Start-to-start with a two-day lag", vi: "Bắt đầu-bắt đầu (SS) với độ trễ hai ngày" },
      { en: "Finish-to-finish with a two-day lead", vi: "Kết thúc-kết thúc (FF) với độ sớm (lead) hai ngày" },
      { en: "Finish-to-start with a two-day lead", vi: "Kết thúc-bắt đầu (FS) với độ sớm (lead) hai ngày" }
    ],
    a: 3,
    exp: "Đáp án đúng: quan hệ FS thông thường là B bắt đầu sau khi A kết thúc; khi B được phép bắt đầu sớm hơn hai ngày trước khi A kết thúc thì đó là FS với lead hai ngày (lead âm). Lag là độ trễ, làm B bắt đầu muộn hơn, ngược với tình huống này. SS (hai việc cùng bắt đầu) và FF (hai việc cùng kết thúc) là các kiểu quan hệ khác, không mô tả mối liên hệ giữa lúc B bắt đầu và lúc A kết thúc."
  },
  {
    id: "R21", domain: "process", topic: "Nén tiến độ",
    q: {
      en: "The project is behind schedule. The sponsor approves extra budget, and the PM adds resources to critical path activities to shorten the duration. Which technique is this?",
      vi: "Dự án bị chậm tiến độ. Nhà tài trợ duyệt thêm ngân sách, và PM bổ sung nguồn lực cho các hoạt động trên đường găng để rút ngắn thời gian. Đây là kỹ thuật nào?"
    },
    opts: [
      { en: "Fast tracking", vi: "Làm song song (fast tracking)" },
      { en: "Crashing", vi: "Tăng cường nguồn lực (crashing)" },
      { en: "Resource levelling", vi: "Cân bằng nguồn lực (resource levelling)" },
      { en: "Rolling wave planning", vi: "Lập kế hoạch cuốn chiếu (rolling wave)" }
    ],
    a: 1,
    exp: "Đáp án đúng: crashing là thêm nguồn lực cho các hoạt động trên đường găng để rút ngắn thời gian, đổi lại chi phí tăng. Fast tracking là làm song song các hoạt động vốn tuần tự, không tốn thêm nguồn lực nhưng tăng rủi ro làm lại. Cân bằng nguồn lực điều chỉnh lịch theo ràng buộc nguồn lực và thường kéo dài tiến độ. Lập kế hoạch cuốn chiếu là chi tiết hóa dần kế hoạch, không phải kỹ thuật nén tiến độ."
  },
  {
    id: "R22", domain: "process", topic: "Tính độ trễ cho phép (float)",
    q: {
      en: "An activity has an early start of day 5, a duration of 4 days, and a late start of day 8. How much total float does it have?",
      vi: "Một hoạt động có thời điểm bắt đầu sớm là ngày 5, thời lượng 4 ngày và thời điểm bắt đầu muộn là ngày 8. Độ trễ cho phép tổng (total float) là bao nhiêu?"
    },
    opts: [
      { en: "1 day", vi: "1 ngày" },
      { en: "4 days", vi: "4 ngày" },
      { en: "3 days", vi: "3 ngày" },
      { en: "7 days", vi: "7 ngày" }
    ],
    a: 2,
    exp: "Đáp án đúng: total float = LS − ES = 8 − 5 = 3 ngày. Kiểm tra lại: EF = ES + thời lượng = 9, LF = LS + thời lượng = 12, LF − EF = 3. Các số khác sai: 4 chỉ là thời lượng của hoạt động; 7 và 1 không suy ra từ công thức đúng nào."
  },
  {
    id: "R23", domain: "process", topic: "Giá trị thu được: đọc chỉ số",
    q: {
      en: "A project has PV = 100, EV = 80, and AC = 90 (in thousands). What is the project status?",
      vi: "Một dự án có PV = 100, EV = 80 và AC = 90 (đơn vị nghìn). Tình trạng dự án là gì?"
    },
    opts: [
      { en: "Behind schedule and over budget.", vi: "Chậm tiến độ và vượt ngân sách." },
      { en: "Ahead of schedule and under budget.", vi: "Vượt tiến độ và dưới ngân sách." },
      { en: "Behind schedule and under budget.", vi: "Chậm tiến độ và dưới ngân sách." },
      { en: "On schedule and over budget.", vi: "Đúng tiến độ và vượt ngân sách." }
    ],
    a: 0,
    exp: "Đáp án đúng: SV = EV − PV = 80 − 100 = −20, tức chậm tiến độ (SPI = 0,8). CV = EV − AC = 80 − 90 = −10, tức vượt ngân sách (CPI ≈ 0,89). Cả hai chỉ số đều dưới 1 nên dự án vừa chậm vừa vượt chi phí. Các đáp án còn lại đảo dấu của SV hoặc CV."
  },
  {
    id: "R24", domain: "process", topic: "Chỉ số hiệu suất cần đạt (TCPI)",
    q: {
      en: "BAC = 1,000, EV = 400, and AC = 500. To finish within the original BAC, what cost performance must the team achieve on the remaining work (TCPI)?",
      vi: "BAC = 1.000, EV = 400 và AC = 500. Để hoàn thành trong BAC ban đầu, nhóm phải đạt hiệu suất chi phí bao nhiêu cho phần việc còn lại (TCPI)?"
    },
    opts: [
      { en: "0.8", vi: "0,8" },
      { en: "1.0", vi: "1,0" },
      { en: "1.2", vi: "1,2" },
      { en: "1.5", vi: "1,5" }
    ],
    a: 2,
    exp: "Đáp án đúng: TCPI = (BAC − EV) / (BAC − AC) = (1.000 − 400) / (1.000 − 500) = 600 / 500 = 1,2, nghĩa là mỗi đồng chi từ giờ phải tạo ra 1,2 đồng giá trị. 0,8 là CPI hiện tại (400 / 500). 1,5 là kết quả của việc dùng sai mẫu số (600 / 400). 1,0 chỉ đúng khi dự án đang đúng ngân sách."
  },
  {
    id: "R25", domain: "process", topic: "Chênh lệch khi hoàn thành (VAC)",
    q: {
      en: "BAC is 2,000 and the latest EAC is 2,400. What is the Variance at Completion (VAC), and what does it mean?",
      vi: "BAC là 2.000 và EAC mới nhất là 2.400. Chênh lệch khi hoàn thành (VAC) là bao nhiêu và có ý nghĩa gì?"
    },
    opts: [
      { en: "+400: the project is expected to finish under budget.", vi: "+400: dự kiến hoàn thành dưới ngân sách." },
      { en: "−400: the project is expected to finish over budget.", vi: "−400: dự kiến hoàn thành vượt ngân sách." },
      { en: "+400: the project is expected to finish over budget.", vi: "+400: dự kiến hoàn thành vượt ngân sách." },
      { en: "−2,400: the project has already overspent.", vi: "−2.400: dự án đã chi vượt." }
    ],
    a: 1,
    exp: "Đáp án đúng: VAC = BAC − EAC = 2.000 − 2.400 = −400. Giá trị âm nghĩa là dự kiến chi vượt ngân sách ban đầu 400. Hai đáp án có +400 sai dấu (nếu EAC lớn hơn BAC thì không thể dưới ngân sách). −2.400 lấy nhầm EAC làm VAC và nói về chi tiêu đã xảy ra, trong khi VAC là dự báo cho toàn dự án."
  },
  {
    id: "R26", domain: "process", topic: "Ma trận phân công (RACI)",
    q: {
      en: "Team members are unsure who must approve deliverables, and some work is being done twice. Which action BEST addresses this?",
      vi: "Các thành viên không rõ ai phải phê duyệt sản phẩm bàn giao và một số việc bị làm hai lần. Hành động nào giải quyết tốt nhất?"
    },
    opts: [
      { en: "Update the organisational chart to show every reporting line more clearly.", vi: "Cập nhật sơ đồ tổ chức để thể hiện rõ hơn mọi quan hệ báo cáo." },
      { en: "Create a resource histogram to show how each person's workload varies over time.", vi: "Lập biểu đồ nguồn lực (histogram) để thấy khối lượng việc của từng người thay đổi theo thời gian." },
      { en: "Add more detail to the WBS dictionary to describe each deliverable in full.", vi: "Bổ sung chi tiết cho từ điển WBS để mô tả đầy đủ từng sản phẩm bàn giao." },
      { en: "Create a RACI matrix that assigns one accountable person per deliverable.", vi: "Lập ma trận RACI chỉ định một người chịu trách nhiệm giải trình cho mỗi sản phẩm bàn giao." }
    ],
    a: 3,
    exp: "Đáp án đúng: ma trận RACI làm rõ ai Thực hiện (Responsible), ai Chịu trách nhiệm giải trình (Accountable), ai Được tham vấn, ai Được thông báo, với nguyên tắc mỗi sản phẩm chỉ có một người Accountable. Sơ đồ tổ chức cho thấy quan hệ báo cáo, không phân công theo sản phẩm. Biểu đồ nguồn lực cho thấy mức sử dụng theo thời gian. Từ điển WBS mô tả nội dung từng thành phần, không chỉ rõ ai duyệt."
  },
  {
    id: "R27", domain: "process", topic: "Rủi ro thứ cấp",
    q: {
      en: "A mitigation action reduces the probability of a supplier delay but introduces a new risk of higher costs. What is this new risk called?",
      vi: "Một biện pháp giảm thiểu làm giảm xác suất nhà cung cấp giao trễ nhưng lại tạo ra rủi ro mới về chi phí cao hơn. Rủi ro mới này gọi là gì?"
    },
    opts: [
      { en: "Residual risk", vi: "Rủi ro còn lại (residual risk)" },
      { en: "Secondary risk", vi: "Rủi ro thứ cấp (secondary risk)" },
      { en: "Trigger condition", vi: "Điều kiện kích hoạt (trigger)" },
      { en: "Contingency risk", vi: "Rủi ro dự phòng" }
    ],
    a: 1,
    exp: "Đáp án đúng: rủi ro thứ cấp là rủi ro mới phát sinh do chính việc thực hiện một biện pháp ứng phó rủi ro; cần được nhận diện, phân tích và đưa vào sổ rủi ro. Rủi ro còn lại là phần rủi ro vẫn tồn tại sau khi đã ứng phó, không phải rủi ro mới. Điều kiện kích hoạt là dấu hiệu cảnh báo rủi ro sắp xảy ra. Không có khái niệm chuẩn nào gọi là rủi ro dự phòng."
  },
  {
    id: "R28", domain: "process", topic: "Ứng phó cơ hội (rủi ro tích cực)",
    q: {
      en: "The team identifies an opportunity to win extra benefit but lacks the expertise. It forms a joint venture with a specialised firm to capture the opportunity. Which strategy is this?",
      vi: "Nhóm nhận diện một cơ hội thu thêm lợi ích nhưng thiếu chuyên môn. Nhóm lập liên doanh với một công ty chuyên ngành để nắm bắt cơ hội. Đây là chiến lược nào?"
    },
    opts: [
      { en: "Exploit", vi: "Khai thác (exploit)" },
      { en: "Enhance", vi: "Tăng cường (enhance)" },
      { en: "Share", vi: "Chia sẻ (share)" },
      { en: "Accept", vi: "Chấp nhận (accept)" }
    ],
    a: 2,
    exp: "Đáp án đúng: chia sẻ (share) là giao một phần cơ hội cho bên thứ ba có năng lực tốt hơn để cùng nắm bắt và cùng hưởng lợi, ví dụ liên doanh. Khai thác là làm cho cơ hội chắc chắn xảy ra. Tăng cường là nâng xác suất hoặc tác động tích cực. Chấp nhận là không chủ động làm gì, sẵn sàng tận dụng nếu cơ hội xảy ra."
  },
  {
    id: "R29", domain: "process", topic: "Lựa chọn nhà cung cấp",
    q: {
      en: "Five sellers have submitted proposals. Which approach BEST supports an objective selection?",
      vi: "Năm nhà cung cấp đã nộp đề xuất. Cách nào hỗ trợ lựa chọn khách quan tốt nhất?"
    },
    opts: [
      { en: "Define evaluation criteria and weights before reading the proposals, then score each one against them.", vi: "Xác định tiêu chí và trọng số đánh giá trước khi đọc đề xuất, rồi chấm điểm từng đề xuất theo đó." },
      { en: "Choose the lowest-priced proposal, since all five sellers claim to meet the basic requirements.", vi: "Chọn đề xuất giá thấp nhất vì cả năm nhà cung cấp đều nói đáp ứng yêu cầu cơ bản." },
      { en: "Choose the seller the team has used before, because its performance is already known.", vi: "Chọn nhà cung cấp mà nhóm đã từng dùng vì đã biết rõ năng lực của họ." },
      { en: "Let the sponsor choose after reading the proposals, because the sponsor funds the contract.", vi: "Để nhà tài trợ chọn sau khi đọc các đề xuất, vì nhà tài trợ cấp vốn cho hợp đồng." }
    ],
    a: 0,
    exp: "Đáp án đúng: tiêu chí và trọng số xác định trước khi nhận hồ sơ giúp chấm điểm khách quan, nhất quán và có thể giải trình. Chọn giá thấp nhất bỏ qua chất lượng và năng lực. Chọn người đã quen là thiên vị và không công bằng với các bên khác. Để nhà tài trợ chọn theo cảm nhận thiếu cơ sở đánh giá có thể kiểm chứng."
  },
  {
    id: "R30", domain: "process", topic: "Tranh chấp hợp đồng",
    q: {
      en: "A seller claims extra payment for work the seller says is a change, while the buyer believes it was in the original scope. What should the PM do FIRST?",
      vi: "Nhà cung cấp đòi thanh toán thêm cho công việc mà họ cho là thay đổi, trong khi bên mua cho rằng việc đó nằm trong phạm vi ban đầu. PM nên làm gì ĐẦU TIÊN?"
    },
    opts: [
      { en: "Pay the claim in full to avoid delays and protect the relationship with the seller.", vi: "Thanh toán đầy đủ khoản đòi để tránh chậm trễ và giữ quan hệ với nhà cung cấp." },
      { en: "Terminate the contract and look for another seller who accepts the original scope.", vi: "Chấm dứt hợp đồng và tìm nhà cung cấp khác chấp nhận phạm vi ban đầu." },
      { en: "Take the dispute straight to court so that an independent judge decides which party is right.", vi: "Đưa thẳng tranh chấp ra tòa để thẩm phán độc lập quyết định bên nào đúng." },
      { en: "Review the contract terms and the change control procedure, then negotiate with the seller.", vi: "Xem lại điều khoản hợp đồng và quy trình kiểm soát thay đổi, sau đó thương lượng với nhà cung cấp." }
    ],
    a: 3,
    exp: "Đáp án đúng: bước đầu là xem lại điều khoản hợp đồng và quy trình kiểm soát thay đổi để xác định khiếu nại có cơ sở không, sau đó thương lượng. Nếu không giải quyết được mới dùng các biện pháp giải quyết tranh chấp thay thế (hòa giải, trọng tài) và cuối cùng mới đến tòa. Trả ngay khi chưa xác minh có thể trả sai. Chấm dứt hợp đồng hoặc kiện ra tòa là bước cực đoan, tốn kém và làm hỏng quan hệ."
  },
  {
    id: "R31", domain: "process", topic: "Chi phí chất lượng",
    q: {
      en: "Which of the following is a PREVENTION cost within the cost of quality?",
      vi: "Khoản nào sau đây là chi phí PHÒNG NGỪA trong chi phí chất lượng?"
    },
    opts: [
      { en: "Rework of defective deliverables", vi: "Làm lại các sản phẩm bị lỗi" },
      { en: "Inspection and testing of finished products", vi: "Kiểm tra và thử nghiệm sản phẩm hoàn thành" },
      { en: "Training the team on quality standards", vi: "Đào tạo nhóm về tiêu chuẩn chất lượng" },
      { en: "Warranty claims from customers", vi: "Yêu cầu bảo hành từ khách hàng" }
    ],
    a: 2,
    exp: "Đáp án đúng: chi phí phòng ngừa là chi phí bỏ ra để tránh lỗi xảy ra, như đào tạo, quy trình tốt, thiết kế chất lượng. Kiểm tra và thử nghiệm là chi phí thẩm định (appraisal). Làm lại và bảo hành là chi phí do không phù hợp (failure): lỗi nội bộ phát hiện trước khi giao và lỗi bên ngoài phát hiện sau khi giao. Phòng ngừa và thẩm định thuộc nhóm chi phí phù hợp (conformance)."
  },
  {
    id: "R32", domain: "process", topic: "Biểu đồ kiểm soát",
    q: {
      en: "A control chart shows seven consecutive data points above the mean, all within the control limits. What should the PM do?",
      vi: "Một biểu đồ kiểm soát cho thấy bảy điểm dữ liệu liên tiếp nằm trên đường trung bình, tất cả vẫn trong giới hạn kiểm soát. PM nên làm gì?"
    },
    opts: [
      { en: "Do nothing, because all points are within the control limits and the process is therefore in control.", vi: "Không làm gì vì mọi điểm đều trong giới hạn kiểm soát nên quy trình vẫn trong tầm kiểm soát." },
      { en: "Investigate for an assignable cause, since the pattern suggests the process may not be stable.", vi: "Điều tra nguyên nhân có thể xác định, vì xu hướng này cho thấy quy trình có thể không ổn định." },
      { en: "Widen the control limits so that the data fits inside them and the chart stops flagging patterns.", vi: "Nới rộng giới hạn kiểm soát để dữ liệu nằm lọt trong đó và biểu đồ không còn báo hiệu xu hướng." },
      { en: "Stop the project immediately until the cause of the pattern has been fully identified and removed.", vi: "Dừng dự án ngay lập tức cho đến khi nguyên nhân của xu hướng được xác định và loại bỏ hoàn toàn." }
    ],
    a: 1,
    exp: "Đáp án đúng: quy tắc bảy (rule of seven): bảy điểm liên tiếp cùng một phía đường trung bình là dấu hiệu không ngẫu nhiên, nên cần điều tra nguyên nhân có thể xác định (assignable cause) dù chưa vượt giới hạn. Coi là bình thường vì còn trong giới hạn bỏ qua dấu hiệu sớm. Nới rộng giới hạn là che giấu vấn đề. Dừng dự án là phản ứng quá mức."
  },
  {
    id: "R33", domain: "process", topic: "Giao tiếp kéo (pull)",
    q: {
      en: "The sponsor wants to check project status at any time without waiting for reports. Which communication approach BEST meets this need?",
      vi: "Nhà tài trợ muốn xem tình hình dự án bất cứ lúc nào mà không phải chờ báo cáo. Cách giao tiếp nào đáp ứng tốt nhất?"
    },
    opts: [
      { en: "Pull communication, such as an online dashboard the sponsor can open on demand", vi: "Giao tiếp kéo (pull), như bảng điều khiển trực tuyến để nhà tài trợ mở xem khi cần" },
      { en: "Push communication, such as a weekly email with the latest status sent to the sponsor", vi: "Giao tiếp đẩy (push), như email hằng tuần gửi tình hình mới nhất cho nhà tài trợ" },
      { en: "Interactive communication, such as a daily meeting held with the sponsor and key stakeholders", vi: "Giao tiếp tương tác, như họp hằng ngày với nhà tài trợ và các bên liên quan chủ chốt" },
      { en: "A formal written status report, reviewed in a meeting with the sponsor every month", vi: "Báo cáo tình hình chính thức bằng văn bản, được xem xét trong cuộc họp với nhà tài trợ mỗi tháng" }
    ],
    a: 0,
    exp: "Đáp án đúng: giao tiếp kéo để thông tin ở nơi người nhận tự truy cập khi cần (bảng điều khiển, cổng thông tin nội bộ), phù hợp nhu cầu xem bất cứ lúc nào. Giao tiếp đẩy gửi thông tin đến người nhận theo lịch, người nhận vẫn phải chờ. Họp hằng ngày là tương tác, tốn thời gian của nhà tài trợ. Báo cáo hằng tháng quá thưa."
  },
  {
    id: "R34", domain: "process", topic: "Định nghĩa hoàn thành (Definition of Done)",
    q: {
      en: "An agile team often disagrees about whether a user story is finished, and unfinished work keeps carrying over. What should the team do?",
      vi: "Một nhóm agile thường bất đồng về việc một user story đã xong hay chưa, và việc dang dở liên tục bị chuyển sang sprint sau. Nhóm nên làm gì?"
    },
    opts: [
      { en: "Let the PM decide each time whether a story is really finished.", vi: "Để PM quyết định mỗi lần xem một story đã thật sự xong chưa." },
      { en: "Extend the sprint length so unfinished stories can be completed.", vi: "Kéo dài độ dài sprint để các story dang dở kịp hoàn thành." },
      { en: "Remove acceptance testing so stories can be closed more quickly.", vi: "Bỏ kiểm thử nghiệm thu để các story được đóng nhanh hơn." },
      { en: "Agree on a clear Definition of Done as a team and apply it to every story.", vi: "Cả nhóm thống nhất Định nghĩa hoàn thành rõ ràng và áp dụng cho mọi story." }
    ],
    a: 3,
    exp: "Đáp án đúng: Định nghĩa hoàn thành (DoD) là tiêu chí chung nhóm thống nhất để biết một hạng mục thật sự xong (mã, kiểm thử, tài liệu...), giảm tranh cãi và việc dang dở. PM quyết định từng lần làm nhóm mất quyền tự tổ chức và thiếu nhất quán. Kéo dài sprint không giải quyết việc thiếu tiêu chí. Bỏ kiểm thử nghiệm thu làm giảm chất lượng và che giấu việc chưa xong."
  },
  {
    id: "R35", domain: "process", topic: "Mục tiêu sprint (Sprint Goal)",
    q: {
      en: "Midway through a sprint, the team realises it cannot complete all planned items. What guides their next step?",
      vi: "Giữa sprint, nhóm nhận ra không thể làm xong mọi hạng mục đã lên kế hoạch. Điều gì định hướng bước tiếp theo của họ?"
    },
    opts: [
      { en: "The original sprint backlog, which is a fixed commitment that must be completed in full whatever happens.", vi: "Sprint backlog ban đầu, là cam kết cố định bắt buộc phải làm hết dù có chuyện gì xảy ra." },
      { en: "The Sprint Goal: the team renegotiates scope with the Product Owner while still meeting the goal.", vi: "Mục tiêu sprint: nhóm thương lượng lại phạm vi với Product Owner nhưng vẫn đạt mục tiêu." },
      { en: "The Scrum Master's decision on which items to drop, so that the team is protected from pressure.", vi: "Quyết định của Scrum Master về hạng mục nào bị bỏ, để nhóm được bảo vệ khỏi áp lực." },
      { en: "The retrospective at the end of the project, where all the sprint problems will be reviewed.", vi: "Buổi retrospective ở cuối dự án, nơi mọi vấn đề của sprint sẽ được rà soát." }
    ],
    a: 1,
    exp: "Đáp án đúng: Sprint Goal là cam kết của sprint; phạm vi (sprint backlog) có thể được thương lượng lại giữa nhóm phát triển và Product Owner khi có thêm hiểu biết, miễn là không đe dọa mục tiêu. Sprint backlog không cố định tuyệt đối. Scrum Master không quyết định nội dung công việc. Retrospective cuối dự án quá xa để xử lý vấn đề đang xảy ra trong sprint."
  },
  {
    id: "R36", domain: "process", topic: "Biểu đồ burndown",
    q: {
      en: "A sprint burndown chart is nearly flat for the first six days and then drops sharply in the last two days. What does this MOST likely indicate?",
      vi: "Biểu đồ burndown của sprint gần như đi ngang trong sáu ngày đầu rồi tụt mạnh trong hai ngày cuối. Điều này nhiều khả năng cho thấy điều gì?"
    },
    opts: [
      { en: "Work is not completed incrementally, for example stories are too large or testing is left until the end.", vi: "Công việc không được hoàn thành dần dần, ví dụ story quá lớn hoặc dồn kiểm thử về cuối." },
      { en: "The team is working far faster than planned and will finish the sprint scope well before the end.", vi: "Nhóm đang làm nhanh hơn nhiều so với kế hoạch và sẽ xong phạm vi sprint sớm hơn nhiều." },
      { en: "The Product Owner has added a large amount of new scope in the middle of the sprint after planning.", vi: "Product Owner đã thêm một lượng lớn phạm vi mới giữa sprint sau khi lập kế hoạch." },
      { en: "The sprint goal was achieved early, and the team then started pulling in extra stretch items.", vi: "Mục tiêu sprint đã đạt sớm và nhóm sau đó kéo thêm các hạng mục mở rộng vào làm." }
    ],
    a: 0,
    exp: "Đáp án đúng: đường đi ngang rồi tụt vội cuối sprint cho thấy việc không được đóng dần mà dồn về cuối (story quá lớn, kiểm thử muộn), làm tăng rủi ro không xong khi hết sprint. Nên chia nhỏ story và hoàn thành liên tục. Nếu nhóm làm nhanh thì đường sẽ giảm đều từ đầu. Thêm phạm vi làm đường đi lên. Đạt mục tiêu sớm thì đường giảm sớm, không đi ngang suốt sáu ngày."
  },
  {
    id: "R37", domain: "process", topic: "User story và tiêu chí nghiệm thu",
    q: {
      en: "A backlog item reads: 'As a user, I want a better system.' What is the main problem with this story?",
      vi: "Một hạng mục backlog ghi: 'Là người dùng, tôi muốn một hệ thống tốt hơn.' Vấn đề chính của story này là gì?"
    },
    opts: [
      { en: "It lacks a user role, so nobody knows who the feature is for.", vi: "Nó thiếu vai trò người dùng nên không ai biết tính năng dành cho ai." },
      { en: "It is too small to estimate and should be merged into a larger story.", vi: "Nó quá nhỏ để ước tính và nên gộp vào một story lớn hơn." },
      { en: "It is vague and not testable, so it needs refining with acceptance criteria.", vi: "Nó mơ hồ và không kiểm thử được, nên cần làm mịn với tiêu chí nghiệm thu." },
      { en: "It should be written as a technical task for the developers.", vi: "Nó nên được viết dưới dạng công việc kỹ thuật cho lập trình viên." }
    ],
    a: 2,
    exp: "Đáp án đúng: story tốt cần cụ thể, kiểm thử được và có tiêu chí nghiệm thu (theo nguyên tắc INVEST). 'Tốt hơn' không đo được nên không biết khi nào là xong. Story đã có vai trò 'người dùng'. Câu này mơ hồ chứ không phải quá nhỏ; thực ra nó quá lớn và mơ hồ. User story diễn đạt giá trị cho người dùng, không nên chuyển thành công việc kỹ thuật."
  },
  {
    id: "R38", domain: "process", topic: "Kanban: giới hạn WIP",
    q: {
      en: "A Kanban team has many items in progress at once, and cycle times keep growing. What should the team do?",
      vi: "Một nhóm Kanban có nhiều hạng mục đang làm cùng lúc và thời gian chu kỳ cứ tăng dần. Nhóm nên làm gì?"
    },
    opts: [
      { en: "Add more columns to the board so that every step of the work becomes visible.", vi: "Thêm cột vào bảng để mọi bước của công việc đều hiển thị." },
      { en: "Ask members to take on more items in parallel so that no one is ever idle.", vi: "Yêu cầu thành viên nhận thêm nhiều hạng mục song song để không ai rảnh." },
      { en: "Remove the board and use individual task lists, which are easier to manage.", vi: "Bỏ bảng và dùng danh sách công việc cá nhân, dễ quản lý hơn." },
      { en: "Set and enforce Work-in-Progress (WIP) limits so the team focuses on finishing items.", vi: "Đặt và tuân thủ giới hạn công việc đang thực hiện (WIP) để nhóm tập trung hoàn thành từng hạng mục." }
    ],
    a: 3,
    exp: "Đáp án đúng: làm quá nhiều việc cùng lúc gây chuyển đổi ngữ cảnh và nghẽn dòng chảy, làm chu kỳ dài ra. Giới hạn WIP buộc nhóm hoàn thành việc dang dở trước khi nhận việc mới, giúp dòng công việc thông suốt. Thêm cột không giảm lượng việc đang làm. Nhận thêm việc song song làm vấn đề nặng hơn. Bỏ bảng làm mất khả năng quan sát dòng công việc."
  },
  {
    id: "R39", domain: "process", topic: "Scrum: thay đổi giữa sprint",
    q: {
      en: "In the middle of a sprint, a stakeholder asks the team to add an urgent new feature. What is the BEST response according to Scrum?",
      vi: "Giữa sprint, một bên liên quan đề nghị nhóm thêm một tính năng mới khẩn cấp. Phản hồi tốt nhất theo Scrum là gì?"
    },
    opts: [
      { en: "Add it to the sprint immediately without discussion, since the stakeholder says it is urgent for the business and the customer.", vi: "Thêm ngay vào sprint mà không thảo luận, vì bên liên quan nói tính năng này khẩn cấp cho doanh nghiệp và khách hàng." },
      { en: "Refer the stakeholder to the Product Owner, who decides on the backlog and consults the team if the Sprint Goal is at risk.", vi: "Hướng bên liên quan đến Product Owner, người quyết định về backlog và bàn với nhóm nếu mục tiêu sprint bị đe dọa." },
      { en: "Ask the Scrum Master to decide whether to accept it, because the Scrum Master is responsible for protecting the team and the sprint.", vi: "Nhờ Scrum Master quyết định có nhận hay không, vì Scrum Master chịu trách nhiệm bảo vệ nhóm và sprint." },
      { en: "End the sprint immediately and start a new one with the urgent feature placed at the top of the Product Backlog.", vi: "Kết thúc sprint ngay và bắt đầu sprint mới với tính năng khẩn cấp đặt đầu Product Backlog." }
    ],
    a: 1,
    exp: "Đáp án đúng: Product Owner chịu trách nhiệm về Product Backlog nên là đầu mối quyết định yêu cầu mới; đa số đề nghị được đưa vào backlog cho sprint sau. Nếu thật sự khẩn cấp, PO và nhóm thương lượng phạm vi mà không làm hại mục tiêu sprint. Thêm ngay không thảo luận phá vỡ cam kết của nhóm. Scrum Master không quyết định nội dung sản phẩm. Kết thúc sprint chỉ áp dụng khi mục tiêu sprint không còn giá trị."
  },
  {
    id: "R40", domain: "process", topic: "Cách tiếp cận lai (hybrid)",
    q: {
      en: "A project has a hardware component with fixed regulatory requirements and a customer-facing app whose requirements are uncertain. Which approach is MOST appropriate?",
      vi: "Một dự án có phần cứng với yêu cầu quy định cố định và một ứng dụng hướng tới khách hàng với yêu cầu chưa chắc chắn. Cách tiếp cận nào phù hợp nhất?"
    },
    opts: [
      { en: "Use a fully predictive approach for the whole project, to keep one consistent method.", vi: "Dùng cách tiếp cận dự đoán hoàn toàn cho cả dự án, để giữ một phương pháp thống nhất." },
      { en: "Use a fully agile approach for the whole project, including the hardware.", vi: "Dùng cách tiếp cận agile hoàn toàn cho cả dự án, kể cả phần cứng." },
      { en: "Tailor a hybrid approach: predictive planning for the hardware and iterative delivery for the app.", vi: "Điều chỉnh cách tiếp cận lai: lập kế hoạch dự đoán cho phần cứng và giao hàng lặp cho ứng dụng." },
      { en: "Postpone the project until all requirements are stable.", vi: "Hoãn dự án cho đến khi mọi yêu cầu ổn định." }
    ],
    a: 2,
    exp: "Đáp án đúng: tùy chỉnh (tailoring) cách tiếp cận theo đặc điểm từng phần. Phần cứng có yêu cầu quy định cố định, khó sửa khi đã sản xuất, hợp với lập kế hoạch dự đoán; ứng dụng có yêu cầu chưa chắc chắn, hợp với phát triển lặp và phản hồi sớm. Dùng một cách cho tất cả bỏ qua khác biệt giữa hai phần. Chờ yêu cầu ổn định hoàn toàn thường không thực tế."
  },
  {
    id: "R41", domain: "process", topic: "Điều lệ dự án",
    q: {
      en: "A team has started working, but the PM has no formal authority to assign organisational resources. Which document is MISSING?",
      vi: "Nhóm đã bắt đầu làm việc nhưng PM không có thẩm quyền chính thức để phân bổ nguồn lực của tổ chức. Tài liệu nào còn THIẾU?"
    },
    opts: [
      { en: "An approved project charter issued by the sponsor or initiator", vi: "Điều lệ dự án đã được phê duyệt do nhà tài trợ hoặc bên khởi xướng ban hành" },
      { en: "A detailed WBS dictionary describing every work package", vi: "Từ điển WBS chi tiết mô tả từng gói công việc" },
      { en: "A resource calendar showing when each person is available", vi: "Lịch nguồn lực cho biết khi nào từng người sẵn sàng" },
      { en: "A risk register listing all identified project risks", vi: "Sổ rủi ro liệt kê mọi rủi ro đã nhận diện của dự án" }
    ],
    a: 0,
    exp: "Đáp án đúng: điều lệ dự án (project charter) chính thức ủy quyền cho dự án tồn tại và trao cho PM thẩm quyền sử dụng nguồn lực của tổ chức. Thiếu nó, PM làm việc mà không có cơ sở chính thức. Từ điển WBS, lịch nguồn lực và sổ rủi ro là tài liệu lập kế hoạch, không trao thẩm quyền cho PM."
  },
  {
    id: "R42", domain: "process", topic: "Xác nhận phạm vi",
    q: {
      en: "The team has completed and internally verified deliverables. Which process involves the customer formally accepting them?",
      vi: "Nhóm đã hoàn thành và tự kiểm tra các sản phẩm bàn giao. Quy trình nào gồm việc khách hàng chính thức chấp nhận chúng?"
    },
    opts: [
      { en: "Control Quality", vi: "Kiểm soát chất lượng (Control Quality)" },
      { en: "Validate Scope", vi: "Xác nhận phạm vi (Validate Scope)" },
      { en: "Control Scope", vi: "Kiểm soát phạm vi (Control Scope)" },
      { en: "Define Scope", vi: "Xác định phạm vi (Define Scope)" }
    ],
    a: 1,
    exp: "Đáp án đúng: Xác nhận phạm vi là quy trình khách hàng hoặc nhà tài trợ chính thức nghiệm thu các sản phẩm bàn giao đã được kiểm tra. Kiểm soát chất lượng kiểm tra tính đúng đắn của sản phẩm theo yêu cầu chất lượng, thường xảy ra trước xác nhận phạm vi. Kiểm soát phạm vi theo dõi trạng thái phạm vi và quản lý thay đổi. Xác định phạm vi là xây dựng bản mô tả chi tiết phạm vi ở giai đoạn lập kế hoạch."
  },
  {
    id: "R43", domain: "process", topic: "Gold plating",
    q: {
      en: "A developer adds extra features that the customer did not request, because he thinks they will impress the customer. What should the PM do?",
      vi: "Một lập trình viên thêm các tính năng mà khách hàng không yêu cầu vì nghĩ rằng chúng sẽ gây ấn tượng. PM nên làm gì?"
    },
    opts: [
      { en: "Praise the developer's initiative and include the features in the release, since the customer will benefit.", vi: "Khen sáng kiến của lập trình viên và đưa các tính năng vào bản phát hành vì khách hàng sẽ được lợi." },
      { en: "Charge the customer extra for the additional features, since they add real value to the product.", vi: "Tính thêm phí khách hàng cho các tính năng thêm vì chúng tạo thêm giá trị thật cho sản phẩm." },
      { en: "Ignore it as long as the schedule is met and the budget has not been exceeded by the extra work.", vi: "Bỏ qua miễn là kịp tiến độ và phần việc thêm không làm vượt ngân sách." },
      { en: "Stop the extra work, make sure only the agreed scope is delivered, and route new ideas through change control.", vi: "Dừng phần việc thêm, bảo đảm chỉ giao đúng phạm vi đã thống nhất và đưa ý tưởng mới qua kiểm soát thay đổi." }
    ],
    a: 3,
    exp: "Đáp án đúng: thêm tính năng ngoài yêu cầu là gold plating: tăng rủi ro, chi phí và công sức bảo trì mà khách hàng không yêu cầu. PM cần dừng lại, chỉ giao đúng phạm vi đã duyệt và đưa ý tưởng mới qua quy trình kiểm soát thay đổi. Khen và đưa vào bản phát hành là khuyến khích hành vi sai. Tính phí cho thứ khách hàng không yêu cầu là không phù hợp. Bỏ qua làm phạm vi lệch khỏi đường cơ sở."
  },
  {
    id: "R44", domain: "process", topic: "Dự phòng: contingency và management",
    q: {
      en: "Work that was not identified in the risk register and is outside the project scope is discovered, and the PM needs additional funds. From which reserve should the funds come?",
      vi: "Phát hiện một phần việc không có trong sổ rủi ro và nằm ngoài phạm vi dự án, PM cần thêm kinh phí. Kinh phí nên lấy từ quỹ dự phòng nào?"
    },
    opts: [
      { en: "Contingency reserve, which the PM controls and can use without further approval", vi: "Quỹ dự phòng rủi ro (contingency reserve) do PM kiểm soát và có thể dùng mà không cần phê duyệt thêm" },
      { en: "The project's profit margin, used without any approval since the margin belongs to the project", vi: "Phần lợi nhuận của dự án, dùng không cần phê duyệt vì khoản lợi nhuận thuộc về dự án" },
      { en: "Management reserve, after obtaining approval through governance and change control", vi: "Quỹ dự phòng quản lý (management reserve), sau khi được phê duyệt qua quản trị và kiểm soát thay đổi" },
      { en: "A temporary loan from another project's budget, repaid when the extra work is complete", vi: "Khoản mượn tạm từ ngân sách của dự án khác, hoàn trả khi phần việc thêm xong" }
    ],
    a: 2,
    exp: "Đáp án đúng: dự phòng quản lý dành cho công việc không lường trước nằm ngoài phạm vi (ẩn số chưa biết); không thuộc đường cơ sở chi phí, cần phê duyệt và khi dùng thì đưa vào đường cơ sở thông qua kiểm soát thay đổi. Dự phòng rủi ro dành cho các rủi ro đã được nhận diện và nằm trong đường cơ sở chi phí. Lấy từ lợi nhuận hoặc mượn ngân sách dự án khác không có cơ sở quản trị."
  },
  {
    id: "R45", domain: "process", topic: "Cân bằng nguồn lực",
    q: {
      en: "A resource is overallocated across several activities. The PM applies resource levelling. What is the MOST likely effect?",
      vi: "Một nguồn lực bị phân bổ quá mức cho nhiều hoạt động. PM áp dụng cân bằng nguồn lực (resource levelling). Tác động nhiều khả năng nhất là gì?"
    },
    opts: [
      { en: "The project end date may be extended.", vi: "Ngày kết thúc dự án có thể bị kéo dài." },
      { en: "The cost baseline decreases.", vi: "Đường cơ sở chi phí giảm." },
      { en: "The project scope is reduced.", vi: "Phạm vi dự án bị thu hẹp." },
      { en: "The critical path becomes shorter.", vi: "Đường găng trở nên ngắn hơn." }
    ],
    a: 0,
    exp: "Đáp án đúng: cân bằng nguồn lực điều chỉnh ngày bắt đầu và kết thúc các hoạt động theo giới hạn nguồn lực nên thường kéo dài tiến độ và có thể làm thay đổi đường găng. Nó không tự giảm chi phí hay phạm vi. Muốn rút ngắn đường găng phải dùng kỹ thuật nén tiến độ như crashing hoặc fast tracking."
  },

  // ===================== BUSINESS ENVIRONMENT (đợt 2) =====================
  {
    id: "B03", domain: "business", topic: "Các loại PMO",
    q: {
      en: "A PMO provides templates, best practices, and training, but projects are not required to follow them. What type of PMO is this?",
      vi: "Một PMO cung cấp biểu mẫu, thực hành tốt và đào tạo, nhưng các dự án không bắt buộc phải tuân theo. Đây là loại PMO nào?"
    },
    opts: [
      { en: "Directive", vi: "PMO chỉ đạo (directive)" },
      { en: "Controlling", vi: "PMO kiểm soát (controlling)" },
      { en: "Supportive", vi: "PMO hỗ trợ (supportive)" },
      { en: "Autonomous", vi: "PMO tự chủ (autonomous)" }
    ],
    a: 2,
    exp: "Đáp án đúng: PMO hỗ trợ đóng vai trò tư vấn, cung cấp biểu mẫu, thực hành tốt, đào tạo và thông tin từ các dự án khác, mức kiểm soát thấp. PMO kiểm soát yêu cầu tuân thủ ở mức vừa phải (ví dụ dùng khung phương pháp, biểu mẫu nhất định). PMO chỉ đạo kiểm soát cao, trực tiếp quản lý dự án. 'Tự chủ' không phải một loại PMO chuẩn."
  },
  {
    id: "B04", domain: "business", topic: "Chuyển giao sang vận hành",
    q: {
      en: "The deliverable is complete and accepted, but the operations team has not been trained to support it. What should the PM do before closing the project?",
      vi: "Sản phẩm bàn giao đã hoàn thành và được nghiệm thu, nhưng đội vận hành chưa được đào tạo để hỗ trợ. PM nên làm gì trước khi đóng dự án?"
    },
    opts: [
      { en: "Ensure a transition plan is carried out: training, documentation, and formal handover to operations.", vi: "Bảo đảm kế hoạch chuyển giao được thực hiện: đào tạo, tài liệu và bàn giao chính thức cho vận hành." },
      { en: "Close the project, because formal acceptance means that the project work is finished.", vi: "Đóng dự án vì nghiệm thu chính thức nghĩa là công việc của dự án đã xong." },
      { en: "Keep the project open indefinitely until the product is retired and operations are fully independent.", vi: "Giữ dự án mở vô thời hạn cho đến khi sản phẩm ngừng sử dụng và vận hành hoàn toàn tự chủ." },
      { en: "Ask the customer to train the operations team after the project has been formally closed.", vi: "Đề nghị khách hàng đào tạo đội vận hành sau khi dự án đã đóng chính thức." }
    ],
    a: 0,
    exp: "Đáp án đúng: giá trị chỉ được tạo ra khi sản phẩm vận hành ổn định, nên trước khi đóng dự án phải hoàn tất chuyển giao (đào tạo, tài liệu, bàn giao chính thức và xác nhận tiếp nhận). Đóng ngay vì đã nghiệm thu bỏ qua việc vận hành thực tế. Giữ dự án mở vô thời hạn là sai bản chất dự án (có điểm kết thúc). Đẩy việc đào tạo cho khách hàng là đẩy trách nhiệm của dự án."
  },
  {
    id: "B05", domain: "business", topic: "Chọn dự án theo NPV",
    q: {
      en: "Two projects have similar risk and the same strategic fit. Project A has an NPV of 200,000 and Project B has an NPV of 150,000. All else being equal, which should the organisation select?",
      vi: "Hai dự án có rủi ro tương tự và cùng mức phù hợp chiến lược. Dự án A có NPV 200.000 và dự án B có NPV 150.000. Các yếu tố khác như nhau, tổ chức nên chọn dự án nào?"
    },
    opts: [
      { en: "Project B, because it is cheaper to carry out and will tie up less of the organisation's money.", vi: "Dự án B vì rẻ hơn để thực hiện và sẽ chiếm dụng ít tiền của tổ chức hơn." },
      { en: "Project A, because a higher NPV means it adds more value to the organisation overall.", vi: "Dự án A vì NPV cao hơn nghĩa là mang lại nhiều giá trị hơn cho tổ chức nói chung." },
      { en: "Project B, because a lower NPV means that the project carries lower risk for the organisation.", vi: "Dự án B vì NPV thấp hơn nghĩa là dự án mang ít rủi ro hơn cho tổ chức." },
      { en: "Neither, because NPV is not a valid project selection criterion and other methods must be used.", vi: "Không dự án nào vì NPV không phải tiêu chí lựa chọn dự án hợp lệ và phải dùng phương pháp khác." }
    ],
    a: 1,
    exp: "Đáp án đúng: NPV (giá trị hiện tại ròng) là tiêu chí tài chính quy mọi dòng tiền về giá trị hiện tại; khi các yếu tố khác như nhau, NPV cao hơn nghĩa là tạo thêm nhiều giá trị hơn. Đề không nói B rẻ hơn. NPV thấp không đồng nghĩa ít rủi ro. NPV là một tiêu chí lựa chọn hợp lệ và phổ biến."
  },
  {
    id: "B06", domain: "business", topic: "Thời gian hoàn vốn",
    q: {
      en: "A project requires an investment of 120,000 and is expected to generate net benefits of 40,000 per year. What is the payback period?",
      vi: "Một dự án cần khoản đầu tư 120.000 và dự kiến mang lại lợi ích ròng 40.000 mỗi năm. Thời gian hoàn vốn là bao lâu?"
    },
    opts: [
      { en: "2 years", vi: "2 năm" },
      { en: "2.5 years", vi: "2,5 năm" },
      { en: "4 years", vi: "4 năm" },
      { en: "3 years", vi: "3 năm" }
    ],
    a: 3,
    exp: "Đáp án đúng: thời gian hoàn vốn = vốn đầu tư / lợi ích ròng mỗi năm = 120.000 / 40.000 = 3 năm. Các đáp án khác không khớp phép chia: 2 và 2,5 năm là quá ngắn, 4 năm quá dài so với dòng lợi ích đều 40.000 mỗi năm."
  },
  {
    id: "B07", domain: "business", topic: "Cấu trúc ma trận yếu",
    q: {
      en: "In a weak matrix organisation, the PM needs a specialist who reports to a functional manager. What should the PM do?",
      vi: "Trong tổ chức ma trận yếu, PM cần một chuyên gia đang báo cáo cho quản lý chức năng. PM nên làm gì?"
    },
    opts: [
      { en: "Assign the specialist directly to project tasks, since the PM leads the project.", vi: "Giao việc trực tiếp cho chuyên gia vào các nhiệm vụ dự án vì PM dẫn dắt dự án." },
      { en: "Negotiate with the functional manager for the specialist's time and agree on availability.", vi: "Thương lượng với quản lý chức năng về thời gian của chuyên gia và thống nhất mức sẵn sàng." },
      { en: "Ask the sponsor to move the specialist into the project team permanently.", vi: "Đề nghị nhà tài trợ chuyển hẳn chuyên gia vào nhóm dự án." },
      { en: "Hire an external specialist without consulting the functional manager or the sponsor.", vi: "Thuê chuyên gia bên ngoài mà không hỏi quản lý chức năng hay nhà tài trợ." }
    ],
    a: 1,
    exp: "Đáp án đúng: trong ma trận yếu, quản lý chức năng nắm quyền chính với nguồn lực còn PM giữ vai trò điều phối, nên PM cần thương lượng thời gian của chuyên gia với quản lý chức năng. Giao việc trực tiếp vượt thẩm quyền và làm hỏng quan hệ. Chuyển hẳn người vào dự án không phải cách thương lượng ban đầu. Thuê ngoài không tham vấn có thể vượt ngân sách và vi phạm quy định mua sắm."
  },
  {
    id: "B08", domain: "business", topic: "OPA và EEF",
    q: {
      en: "Which of the following is an organisational process asset (OPA) rather than an enterprise environmental factor (EEF)?",
      vi: "Mục nào sau đây là tài sản quy trình của tổ chức (OPA) chứ không phải yếu tố môi trường doanh nghiệp (EEF)?"
    },
    opts: [
      { en: "Organisational culture and company structure", vi: "Văn hóa và cấu trúc của công ty" },
      { en: "Government regulations and industry standards", vi: "Quy định của chính phủ và tiêu chuẩn ngành" },
      { en: "A repository of lessons learned from past projects", vi: "Kho bài học kinh nghiệm từ các dự án trước" },
      { en: "Market conditions and competitor activity", vi: "Điều kiện thị trường và hoạt động của đối thủ" }
    ],
    a: 2,
    exp: "Đáp án đúng: OPA là quy trình, chính sách, mẫu biểu và kho tri thức của chính tổ chức (ví dụ kho bài học kinh nghiệm, hồ sơ dự án cũ). EEF là các điều kiện bên trong hoặc bên ngoài mà nhóm không kiểm soát được: văn hóa, cấu trúc tổ chức, quy định của chính phủ, điều kiện thị trường."
  },
  {
    id: "B09", domain: "business", topic: "Phát triển bền vững",
    q: {
      en: "A supplier offers cheaper materials, but they would increase the project's environmental impact and conflict with the organisation's sustainability commitments. What should the PM do?",
      vi: "Một nhà cung cấp chào vật liệu rẻ hơn, nhưng làm tăng tác động môi trường của dự án và mâu thuẫn với cam kết bền vững của tổ chức. PM nên làm gì?"
    },
    opts: [
      { en: "Evaluate environmental and long-term costs alongside price and present the options to the sponsor.", vi: "Đánh giá chi phí môi trường và dài hạn cùng với giá, rồi trình các phương án cho nhà tài trợ." },
      { en: "Choose the cheaper supplier because cost is the main constraint and the budget is already very tight.", vi: "Chọn nhà cung cấp rẻ hơn vì chi phí là ràng buộc chính và ngân sách vốn đã rất eo hẹp." },
      { en: "Reject the supplier immediately without consulting the sponsor or the procurement department.", vi: "Loại nhà cung cấp ngay mà không hỏi nhà tài trợ hay bộ phận mua sắm." },
      { en: "Choose the cheaper supplier and leave the environmental impact out of the project reports.", vi: "Chọn nhà cung cấp rẻ hơn và không đưa tác động môi trường vào các báo cáo dự án." }
    ],
    a: 0,
    exp: "Đáp án đúng: dự án phải xem xét tác động rộng hơn tiến độ và chi phí, gồm môi trường và cam kết bền vững của tổ chức. PM phân tích đầy đủ và trình phương án để người có thẩm quyền quyết định minh bạch. Chỉ chọn theo giá bỏ qua cam kết của tổ chức. Tự loại nhà cung cấp mà không tham vấn vượt thẩm quyền. Che giấu tác động trong báo cáo là thiếu trung thực."
  },
  {
    id: "B10", domain: "business", topic: "Thực hiện lợi ích sau dự án",
    q: {
      en: "A project has closed, but management wants to know whether the expected benefits were achieved. What should have been done to support this?",
      vi: "Dự án đã đóng nhưng ban lãnh đạo muốn biết các lợi ích kỳ vọng có đạt được không. Cần làm gì từ trước để hỗ trợ việc này?"
    },
    opts: [
      { en: "Nothing, because benefits only appear after closure and are outside the scope of project management.", vi: "Không cần gì, vì lợi ích chỉ xuất hiện sau khi đóng dự án và nằm ngoài phạm vi quản lý dự án." },
      { en: "The PM should stay on the project indefinitely and keep measuring the benefits personally after closure.", vi: "PM nên ở lại dự án vô thời hạn và tự mình tiếp tục đo lợi ích sau khi đóng." },
      { en: "A customer satisfaction survey after delivery is enough to show whether the benefits were achieved.", vi: "Một khảo sát mức độ hài lòng sau khi bàn giao là đủ để biết lợi ích có đạt không." },
      { en: "Define benefit measures and owners in the benefits plan, and hand tracking to the business owner.", vi: "Xác định thước đo và người chịu trách nhiệm trong kế hoạch quản lý lợi ích, rồi bàn giao việc theo dõi cho chủ sở hữu nghiệp vụ." }
    ],
    a: 3,
    exp: "Đáp án đúng: lợi ích thường thể hiện sau khi dự án đóng, nên phải xác định thước đo, thời điểm đo và người chịu trách nhiệm trong kế hoạch quản lý lợi ích, rồi bàn giao cho chủ sở hữu nghiệp vụ theo dõi. Nói lợi ích không liên quan quản lý dự án là sai vì giá trị kinh doanh là mục đích của dự án. PM ở lại vô thời hạn trái với việc dự án có điểm kết thúc. Mức hài lòng không đo được lợi ích kinh doanh."
  },
  {
    id: "B11", domain: "business", topic: "Quản trị dự án và thẩm quyền",
    q: {
      en: "A requested change would significantly alter the business case and exceed the PM's authority tolerances. According to the project governance framework, what should the PM do?",
      vi: "Một thay đổi được đề xuất sẽ làm thay đổi đáng kể business case và vượt ngưỡng thẩm quyền của PM. Theo khung quản trị dự án, PM nên làm gì?"
    },
    opts: [
      { en: "Escalate it with an impact analysis to the steering committee or governing body for decision.", vi: "Trình lên ban chỉ đạo hoặc cơ quan quản trị kèm phân tích tác động để quyết định." },
      { en: "Approve it, since the PM owns the project and is accountable for its success.", vi: "Tự phê duyệt vì PM sở hữu dự án và chịu trách nhiệm về thành công của nó." },
      { en: "Reject it without analysis to protect the baseline and avoid disrupting the team.", vi: "Từ chối không phân tích để bảo vệ đường cơ sở và tránh làm xáo trộn nhóm." },
      { en: "Implement it right away and inform the sponsor afterwards to avoid any delay.", vi: "Thực hiện ngay rồi báo nhà tài trợ sau để tránh chậm trễ." }
    ],
    a: 0,
    exp: "Đáp án đúng: thay đổi vượt ngưỡng thẩm quyền của PM phải được phân tích tác động rồi trình lên cấp có thẩm quyền theo khung quản trị (ban chỉ đạo hoặc cơ quan quản trị). Tự phê duyệt vượt thẩm quyền. Từ chối không phân tích có thể bỏ lỡ thay đổi có giá trị. Làm trước báo sau vi phạm quy trình quản trị."
  },
  {
    id: "B12", domain: "business", topic: "Chương trình, danh mục và dự án",
    q: {
      en: "A group of related projects is managed in a coordinated way to obtain benefits that would not be available if they were managed individually. What is this called?",
      vi: "Một nhóm dự án liên quan được quản lý theo cách phối hợp để đạt những lợi ích không có được nếu quản lý riêng lẻ. Đây gọi là gì?"
    },
    opts: [
      { en: "A portfolio", vi: "Danh mục (portfolio)" },
      { en: "A subproject", vi: "Dự án con (subproject)" },
      { en: "A program", vi: "Chương trình (program)" },
      { en: "An operation", vi: "Hoạt động vận hành (operation)" }
    ],
    a: 2,
    exp: "Đáp án đúng: chương trình là nhóm dự án và công việc liên quan được quản lý phối hợp để đạt lợi ích mà quản lý riêng lẻ không có. Danh mục là tập hợp dự án, chương trình và hoạt động được nhóm lại để đạt mục tiêu chiến lược, không nhất thiết liên quan lẫn nhau. Dự án con là một phần của một dự án. Vận hành là công việc lặp lại, liên tục, không phải dự án."
  }
];
