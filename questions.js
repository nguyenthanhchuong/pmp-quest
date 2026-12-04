// Ngân hàng câu hỏi PMP Quest. Toàn bộ là câu hỏi GỐC viết lại theo phạm vi kiến thức,
// KHÔNG chép từ đề của PMI hay các khoá luyện thi. Chưa được PMI kiểm duyệt — câu nghi
// ngờ thì bấm "Báo câu sai" trong app rồi rà lại.
//
// Cấu trúc một câu:
//   id      mã duy nhất (một chữ cái + số, vd P01, R21, B30, N001); KHÔNG mã hoá domain
//   domain  "people" | "process" | "business"
//   area    PM Area (Knowledge Area PMBOK): integration, scope, schedule, cost, quality,
//           resource, communications, risk, procurement, stakeholder
//   topic   chủ đề ngắn (tiếng Việt)
//   q       { en, vi } đề bài
//   opts    đúng 4 đáp án, mỗi đáp án { en, vi }
//   a       vị trí đáp án đúng trong opts (0-3). App tự xáo thứ tự khi hiển thị.
//           Câu CHỌN NHIỀU đáp án: opts có 5 hoặc 6 lựa chọn, a là MẢNG 2-3 vị trí (vd [1, 3]) và đề
//           phải ghi "(Choose TWO.)" / "(Chọn HAI.)" (hoặc THREE / BA). Chấm đúng và đủ mới tính đúng.
//   exp     giải thích tiếng Việt: vì sao đúng và vì sao các đáp án kia sai
// Domain của từng câu theo PMP ECO 07/2026 (People 33 / Process 41 / Business Environment 26); các tiêu đề đợt bên dưới chỉ là thứ tự nhập.
// Thêm câu mới: chép một khối bên dưới, đổi id, rồi mở test.html để kiểm tra cấu trúc.
const QUESTIONS = [
  // ===================== ĐỢT NHẬP: PEOPLE theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "P01", domain: "people", area: "resource", topic: "Quản lý xung đột",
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
    id: "P02", domain: "people", area: "resource", topic: "Lãnh đạo phục vụ",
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
    id: "P03", domain: "people", area: "stakeholder", topic: "Gắn kết bên liên quan",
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
    id: "P04", domain: "people", area: "resource", topic: "Phát triển nhóm",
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
    id: "P05", domain: "people", area: "resource", topic: "Nhóm làm việc từ xa",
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
    id: "P06", domain: "people", area: "resource", topic: "Hiệu suất thành viên",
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
    id: "P07", domain: "people", area: "resource", topic: "Nhóm tự tổ chức",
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
    id: "P08", domain: "process", area: "resource", topic: "Thương lượng nguồn lực",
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
    id: "P09", domain: "people", area: "resource", topic: "Khoảng trống kỹ năng",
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
    id: "P10", domain: "people", area: "communications", topic: "Điều phối cuộc họp",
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
    id: "P11", domain: "business", area: "integration", topic: "Retrospective",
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
    id: "P12", domain: "business", area: "integration", topic: "Đạo đức nghề nghiệp",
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
    id: "P13", domain: "people", area: "resource", topic: "Làm thêm giờ kéo dài",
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

  // ===================== ĐỢT NHẬP: PROCESS theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "R01", domain: "business", area: "integration", topic: "Kiểm soát thay đổi",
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
    id: "R02", domain: "business", area: "risk", topic: "Ứng phó rủi ro",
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
    id: "R03", domain: "business", area: "risk", topic: "Phân tích rủi ro (EMV)",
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
    id: "R04", domain: "process", area: "cost", topic: "Giá trị thu được (EVM)",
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
    id: "R05", domain: "process", area: "cost", topic: "Dự báo chi phí (EAC)",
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
    id: "R06", domain: "process", area: "schedule", topic: "Đường găng và float",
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
    id: "R07", domain: "people", area: "communications", topic: "Kênh giao tiếp",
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
    id: "R08", domain: "process", area: "scope", topic: "Scrum: Product Backlog",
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
    id: "R09", domain: "process", area: "schedule", topic: "Agile: Velocity",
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
    id: "R10", domain: "process", area: "scope", topic: "Quản lý phạm vi",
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
    id: "R11", domain: "process", area: "procurement", topic: "Mua sắm: loại hợp đồng",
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
    id: "R12", domain: "process", area: "quality", topic: "Kiểm soát chất lượng",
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
    id: "R13", domain: "process", area: "integration", topic: "Khởi động dự án",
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
    id: "R14", domain: "process", area: "integration", topic: "Đóng dự án",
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
    id: "R15", domain: "business", area: "risk", topic: "Rủi ro đã xảy ra",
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

  // ===================== ĐỢT NHẬP: BUSINESS ENVIRONMENT theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "B01", domain: "business", area: "integration", topic: "Tuân thủ quy định",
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
    id: "B02", domain: "process", area: "integration", topic: "Lợi ích kinh doanh",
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

  // ===================== ĐỢT NHẬP: PEOPLE (đợt 2) theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "P14", domain: "people", area: "resource", topic: "Ra quyết định nhóm",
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
    id: "P15", domain: "people", area: "resource", topic: "Động lực (Herzberg)",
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
    id: "P16", domain: "people", area: "resource", topic: "Nhóm đa văn hóa",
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
    id: "P17", domain: "people", area: "stakeholder", topic: "Kháng cự thay đổi",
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
    id: "P18", domain: "people", area: "resource", topic: "Ủy quyền",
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
    id: "P19", domain: "business", area: "integration", topic: "Quà tặng và xung đột lợi ích",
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
    id: "P20", domain: "people", area: "resource", topic: "Phản hồi cho thành viên",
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
    id: "P21", domain: "people", area: "stakeholder", topic: "Nhà tài trợ ít tham gia",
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
    id: "P22", domain: "people", area: "resource", topic: "Xây dựng niềm tin",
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
    id: "P23", domain: "people", area: "communications", topic: "Nhóm nhiều múi giờ",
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
    id: "P24", domain: "people", area: "resource", topic: "Vai trò Scrum Master",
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
    id: "P25", domain: "people", area: "stakeholder", topic: "Yêu cầu xung đột giữa các bên",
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
    id: "P26", domain: "people", area: "stakeholder", topic: "Quyền lực và ảnh hưởng",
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
    id: "P27", domain: "people", area: "communications", topic: "Lắng nghe tích cực",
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
    id: "P28", domain: "people", area: "stakeholder", topic: "Quản lý kỳ vọng khách hàng",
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
    id: "P29", domain: "people", area: "stakeholder", topic: "Bên liên quan mới xuất hiện",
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
    id: "P30", domain: "business", area: "integration", topic: "Đạo đức: số liệu sai lệch",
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
    id: "P31", domain: "people", area: "resource", topic: "Điều lệ nhóm và quy tắc chung",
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
    id: "P32", domain: "people", area: "resource", topic: "Lãnh đạo tình huống",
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
    id: "P33", domain: "people", area: "integration", topic: "Chuyển giao tri thức",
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

  // ===================== ĐỢT NHẬP: PROCESS (đợt 2) theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "R16", domain: "process", area: "scope", topic: "WBS và quy tắc 100%",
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
    id: "R17", domain: "process", area: "scope", topic: "Gói công việc",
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
    id: "R18", domain: "process", area: "schedule", topic: "Ước tính ba điểm (PERT)",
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
    id: "R19", domain: "business", area: "integration", topic: "Bài học kinh nghiệm",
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
    id: "R20", domain: "process", area: "schedule", topic: "Quan hệ phụ thuộc: lead và lag",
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
    id: "R21", domain: "process", area: "schedule", topic: "Nén tiến độ",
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
    id: "R22", domain: "process", area: "schedule", topic: "Tính độ trễ cho phép (float)",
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
    id: "R23", domain: "process", area: "cost", topic: "Giá trị thu được: đọc chỉ số",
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
    id: "R24", domain: "process", area: "cost", topic: "Chỉ số hiệu suất cần đạt (TCPI)",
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
    id: "R25", domain: "process", area: "cost", topic: "Chênh lệch khi hoàn thành (VAC)",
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
    id: "R26", domain: "process", area: "resource", topic: "Ma trận phân công (RACI)",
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
    id: "R27", domain: "business", area: "risk", topic: "Rủi ro thứ cấp",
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
    id: "R28", domain: "business", area: "risk", topic: "Ứng phó cơ hội (rủi ro tích cực)",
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
    id: "R29", domain: "process", area: "procurement", topic: "Lựa chọn nhà cung cấp",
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
    id: "R30", domain: "process", area: "procurement", topic: "Tranh chấp hợp đồng",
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
    id: "R31", domain: "process", area: "quality", topic: "Chi phí chất lượng",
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
    id: "R32", domain: "process", area: "quality", topic: "Biểu đồ kiểm soát",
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
    id: "R33", domain: "people", area: "communications", topic: "Giao tiếp kéo (pull)",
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
    id: "R34", domain: "process", area: "quality", topic: "Định nghĩa hoàn thành (Definition of Done)",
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
    id: "R35", domain: "process", area: "scope", topic: "Mục tiêu sprint (Sprint Goal)",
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
    id: "R36", domain: "process", area: "schedule", topic: "Biểu đồ burndown",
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
    id: "R37", domain: "process", area: "scope", topic: "User story và tiêu chí nghiệm thu",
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
    id: "R38", domain: "process", area: "schedule", topic: "Kanban: giới hạn WIP",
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
    id: "R39", domain: "process", area: "scope", topic: "Scrum: thay đổi giữa sprint",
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
    id: "R40", domain: "process", area: "integration", topic: "Cách tiếp cận lai (hybrid)",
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
    id: "R41", domain: "process", area: "integration", topic: "Điều lệ dự án",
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
    id: "R42", domain: "process", area: "scope", topic: "Xác nhận phạm vi",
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
    id: "R43", domain: "process", area: "scope", topic: "Gold plating",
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
    id: "R44", domain: "business", area: "risk", topic: "Dự phòng: contingency và management",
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
    id: "R45", domain: "process", area: "resource", topic: "Cân bằng nguồn lực",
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

  // ===================== ĐỢT NHẬP: BUSINESS ENVIRONMENT (đợt 2) theo đề cương cũ (domain đã gắn lại theo ECO 07/2026, xem trường domain) =====================
  {
    id: "B03", domain: "business", area: "integration", topic: "Các loại PMO",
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
    id: "B04", domain: "process", area: "integration", topic: "Chuyển giao sang vận hành",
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
    id: "B05", domain: "process", area: "integration", topic: "Chọn dự án theo NPV",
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
    id: "B06", domain: "process", area: "integration", topic: "Thời gian hoàn vốn",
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
    id: "B07", domain: "business", area: "resource", topic: "Cấu trúc ma trận yếu",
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
    id: "B08", domain: "business", area: "integration", topic: "OPA và EEF",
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
    id: "B09", domain: "business", area: "integration", topic: "Phát triển bền vững",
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
    id: "B10", domain: "process", area: "integration", topic: "Thực hiện lợi ích sau dự án",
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
    id: "B11", domain: "business", area: "integration", topic: "Quản trị dự án và thẩm quyền",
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
    id: "B12", domain: "business", area: "integration", topic: "Chương trình, danh mục và dự án",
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
  },
  // ===================== MỞ RỘNG 04/12/2026: theo PM Area (viết gốc, chưa được chấm) =====================
    {
      id: "P34", domain: "business", area: "scope", topic: "Yêu cầu lách qua kênh chính thức",
      q: {
        en: "A friendly business user keeps walking up to individual developers and asking for small extras, and the helpful developers say yes. The sprint goal is now at risk. What should you do?",
        vi: "Một người dùng nghiệp vụ thân thiện liên tục đến gặp từng lập trình viên xin thêm các việc nhỏ, và các bạn nhiệt tình đều nhận lời. Mục tiêu sprint đang bị đe dọa. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Instruct the developers to refuse any request from that user and to stop all conversations with the business side.", vi: "Chỉ thị cho lập trình viên từ chối mọi yêu cầu của người dùng đó và ngừng mọi trao đổi với phía nghiệp vụ." },
        { en: "Ask the developers to absorb the extra items quietly with unpaid overtime so the sprint plan stays untouched.", vi: "Yêu cầu lập trình viên lặng lẽ gánh các việc thêm bằng làm thêm giờ không lương để kế hoạch sprint giữ nguyên." },
        { en: "Create an additional sprint for the small extras so that they do not disturb the current sprint goal.", vi: "Tạo thêm một sprint riêng cho các việc nhỏ này để chúng không làm ảnh hưởng mục tiêu sprint hiện tại." },
        { en: "Coach the team to route every request through the product owner, who ranks it in the backlog against existing work.", vi: "Huấn luyện nhóm chuyển mọi yêu cầu qua product owner, người sẽ xếp thứ tự ưu tiên trong backlog so với công việc hiện có." }
      ],
      a: 3,
      exp: "Đáp án đúng: mọi yêu cầu phải đi qua product owner để được sắp xếp ưu tiên trong backlog, nhờ vậy phạm vi được bảo vệ mà quan hệ với người dùng vẫn tốt; PM/Scrum Master huấn luyện nhóm làm điều này. Cấm hoàn toàn giao tiếp với phía nghiệp vụ phá vỡ sự cộng tác với khách hàng. Làm thêm giờ không lương che giấu vấn đề và gây kiệt sức, không bền vững. Tạo sprint riêng cho việc vặt không giải quyết nguyên nhân là yêu cầu lọt vào mà không qua ưu tiên hóa."
    },
    {
      id: "P35", domain: "process", area: "scope", topic: "Ưu tiên bằng MoSCoW với bên liên quan",
      q: {
        en: "In release planning, the marketing, sales and finance heads each insist that their features are must-haves, and the total is about 40% above the team's capacity. What should the project manager do?",
        vi: "Trong lập kế hoạch phát hành, trưởng bộ phận marketing, bán hàng và tài chính đều khăng khăng tính năng của mình là bắt buộc, và tổng khối lượng vượt khả năng của nhóm khoảng 40%. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Accept all the features as must-haves and ask the team to cover the gap with sustained overtime.", vi: "Chấp nhận tất cả tính năng là bắt buộc và yêu cầu nhóm bù phần chênh lệch bằng làm thêm giờ kéo dài." },
        { en: "Escalate to the sponsor immediately and ask the sponsor to choose which department wins the dispute without any debate.", vi: "Leo thang ngay lên nhà tài trợ và đề nghị nhà tài trợ chọn bộ phận nào thắng trong tranh chấp mà không cần tranh luận." },
        { en: "Facilitate a prioritisation workshop with MoSCoW, using the release goal and the team's capacity data as criteria.", vi: "Điều phối buổi workshop ưu tiên bằng MoSCoW, lấy mục tiêu phát hành và dữ liệu năng lực của nhóm làm tiêu chí." },
        { en: "Rank the features by the seniority of the executive who requested them and start with the top group.", vi: "Xếp hạng tính năng theo thâm niên của lãnh đạo yêu cầu và bắt đầu từ nhóm đứng đầu." }
      ],
      a: 2,
      exp: "Đáp án đúng: khi các bên đều cho là quan trọng, PM điều phối thảo luận có cấu trúc (MoSCoW: Must, Should, Could, Won't) dựa trên mục tiêu chung và năng lực thật để họ tự thống nhất. Chấp nhận tất cả rồi bắt nhóm tăng ca là cam kết vượt năng lực và gây kiệt sức. Leo thang ngay là quá sớm, PM phải thử giúp các bên tự giải quyết trước. Xếp theo thâm niên không dựa trên giá trị hay năng lực nên cho kết quả kém."
    },
    {
      id: "P36", domain: "people", area: "scope", topic: "Nhóm phản đối cam kết phạm vi",
      q: {
        en: "The sponsor has promised customers a scope by a fixed date. The team privately believes it is unachievable, but no one speaks up in meetings. A team member confides in you. What should you do FIRST?",
        vi: "Nhà tài trợ đã hứa với khách hàng một phạm vi vào ngày cố định. Nhóm riêng tư cho rằng không khả thi nhưng không ai lên tiếng trong cuộc họp. Một thành viên tâm sự với anh/chị. Việc đầu tiên nên làm là gì?"
      },
      opts: [
        { en: "Tell the team the commitment stands and ask them to find efficiencies, since the sponsor has already made the promise.", vi: "Nói với nhóm rằng cam kết vẫn giữ nguyên và yêu cầu tìm cách làm hiệu quả hơn, vì nhà tài trợ đã hứa." },
        { en: "Help the team build an evidence-based estimate and capacity view, then take scope and date options to the sponsor.", vi: "Giúp nhóm lập ước tính và bức tranh năng lực dựa trên dữ liệu, rồi đưa các phương án phạm vi và ngày lên nhà tài trợ." },
        { en: "Shorten the plan quietly by dropping testing tasks, so that the promised scope still fits within the date.", vi: "Lặng lẽ rút gọn kế hoạch bằng cách bỏ các việc kiểm thử để phạm vi đã hứa vẫn nằm trong thời hạn." },
        { en: "Wait for the first milestone to be missed so that the evidence is undeniable before raising any concern.", vi: "Chờ đến khi trễ mốc đầu tiên để bằng chứng không thể chối cãi rồi mới nêu mối lo ngại." }
      ],
      a: 1,
      exp: "Đáp án đúng: PM chủ động giúp nhóm có dữ liệu thuyết phục (ước tính, năng lực) và đưa lên nhà tài trợ các phương án cân đối phạm vi, thời gian, nguồn lực để quyết định có thông tin. Ép nhóm cứ làm vì lời hứa đã có bỏ qua rủi ro thật. Cắt kiểm thử âm thầm hạ chất lượng và thiếu minh bạch. Chờ trễ mốc là phản ứng thụ động, gây thiệt hại trước khi hành động."
    },
    {
      id: "P37", domain: "process", area: "scope", topic: "Dùng prototype để thống nhất yêu cầu",
      q: {
        en: "A customer representative keeps changing their mind about screen layouts after the developers have started, causing repeated rework. What is the BEST way to get the team out of this loop?",
        vi: "Một đại diện khách hàng liên tục đổi ý về bố cục màn hình sau khi lập trình viên đã bắt đầu, gây làm lại nhiều lần. Cách tốt nhất để nhóm thoát vòng lặp này là gì?"
      },
      opts: [
        { en: "Build low-fidelity prototypes and review them with the representative so the layout is agreed before coding.", vi: "Dựng prototype độ trung thực thấp và duyệt cùng đại diện để bố cục được thống nhất trước khi lập trình." },
        { en: "Declare the requirements frozen and reject every further comment from the representative as out of scope.", vi: "Tuyên bố đóng băng yêu cầu và từ chối mọi góp ý tiếp theo của đại diện vì nằm ngoài phạm vi." },
        { en: "Ask the developers to build several variants of each screen so the representative can pick one at the end.", vi: "Yêu cầu lập trình viên dựng nhiều biến thể cho mỗi màn hình để đại diện chọn một cái vào cuối." },
        { en: "Request a larger contingency reserve from the sponsor so that repeated rework can continue without friction or delays.", vi: "Xin nhà tài trợ dự phòng lớn hơn để việc làm lại lặp đi lặp lại có thể tiếp tục mà không vướng mắc hay chậm trễ." }
      ],
      a: 0,
      exp: "Đáp án đúng: prototype/wireframe giúp khách hàng nhìn thấy và chốt bố cục sớm với chi phí thấp, làm rõ yêu cầu trước khi tốn công lập trình. Đóng băng yêu cầu và gạt bỏ góp ý làm mất sự cộng tác và có thể giao sản phẩm không dùng được. Dựng nhiều biến thể lãng phí công sức. Xin thêm dự phòng chỉ hợp thức hóa việc làm lại thay vì xử lý nguyên nhân."
    },
    {
      id: "P38", domain: "people", area: "scope", topic: "Truyền đạt phạm vi cho thành viên mới",
      q: {
        en: "A new analyst joins a predictive project and starts working on tasks that are outside the approved scope because nobody explained the boundaries. What should you do?",
        vi: "Một chuyên viên phân tích mới gia nhập dự án dự đoán (predictive) và bắt đầu làm các việc ngoài phạm vi đã duyệt vì không ai giải thích ranh giới. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Tell the analyst to ask colleagues whenever unsure, as the team already knows the scope boundaries well and will help.", vi: "Bảo chuyên viên cứ hỏi đồng nghiệp mỗi khi chưa chắc, vì cả nhóm đã nắm rõ ranh giới phạm vi và sẽ giúp đỡ." },
        { en: "Walk the analyst through the scope statement and exclusions, then confirm understanding before assigning work.", vi: "Hướng dẫn chuyên viên qua bản phát biểu phạm vi và các hạng mục loại trừ, rồi xác nhận đã hiểu trước khi giao việc." },
        { en: "Send a link to the document repository and rely on the analyst to read everything within the first week.", vi: "Gửi đường dẫn kho tài liệu và trông chờ chuyên viên tự đọc hết trong tuần đầu." },
        { en: "Let the work continue and remove anything out of scope later during scope validation with the customer.", vi: "Để công việc tiếp tục và loại bỏ phần ngoài phạm vi sau này trong bước xác nhận phạm vi với khách hàng." }
      ],
      a: 1,
      exp: "Đáp án đúng: PM chủ động onboarding, giải thích phạm vi, hạng mục loại trừ và kiểm tra mức độ hiểu, nhờ đó ngăn công việc ngoài phạm vi (scope creep) ngay từ đầu. Chỉ bảo hỏi đồng nghiệp là thụ động và dễ nhận thông tin sai. Chỉ gửi đường dẫn không đảm bảo người mới hiểu. Để làm tiếp rồi bỏ sau gây lãng phí và xác nhận phạm vi không phải công cụ để dọn việc sai."
    },
    {
      id: "P39", domain: "people", area: "scope", topic: "Workshop yêu cầu: người nói nhiều lấn át",
      q: {
        en: "In a requirements workshop, two vocal managers dominate and the other participants stay silent. Several silent users are the real day-to-day operators. What should the facilitator do?",
        vi: "Trong buổi workshop thu thập yêu cầu, hai quản lý nói nhiều lấn át còn những người khác im lặng. Nhiều người im lặng là người vận hành thực tế hằng ngày. Người điều phối nên làm gì?"
      },
      opts: [
        { en: "Switch to a nominal group technique where everyone writes ideas silently first, followed by structured voting.", vi: "Chuyển sang kỹ thuật nhóm danh nghĩa (nominal group), mọi người trước hết viết ý tưởng âm thầm rồi bỏ phiếu có cấu trúc." },
        { en: "Continue and record the requirements the vocal managers state, since they are the most engaged participants.", vi: "Tiếp tục và ghi nhận các yêu cầu do hai quản lý nêu, vì họ là những người tham gia tích cực nhất." },
        { en: "Cancel the workshop and take the two managers' list as the requirements baseline for the project.", vi: "Hủy workshop và lấy danh sách của hai quản lý làm đường cơ sở yêu cầu của dự án." },
        { en: "Ask the quieter participants to speak louder and challenge the managers openly in front of the group.", vi: "Yêu cầu những người ít nói phát biểu to hơn và phản biện công khai các quản lý trước cả nhóm." }
      ],
      a: 0,
      exp: "Đáp án đúng: kỹ thuật nhóm danh nghĩa cho mọi người đóng góp độc lập trước rồi mới xếp hạng, giảm ảnh hưởng của người nói nhiều và thu được yêu cầu của người vận hành thật. Chỉ ghi lời hai quản lý bỏ sót nhu cầu của người dùng thực tế. Hủy workshop và lấy danh sách của họ làm baseline cũng bỏ sót như vậy. Ép người ít nói phản biện công khai gây áp lực và làm họ im lặng hơn."
    },
    {
      id: "R46", domain: "process", area: "scope", topic: "Ma trận truy vết yêu cầu",
      q: {
        en: "Late in a predictive project the sponsor drops one business requirement. You need to quickly find the design items, deliverables and test cases linked to it. Which artefact helps MOST?",
        vi: "Giai đoạn cuối của dự án dự đoán, nhà tài trợ bỏ một yêu cầu nghiệp vụ. Anh/chị cần nhanh chóng tìm các hạng mục thiết kế, sản phẩm bàn giao và ca kiểm thử liên quan. Tài liệu nào giúp nhiều nhất?"
      },
      opts: [
        { en: "The issue log, which records each problem together with its owner, status and expected resolution date.", vi: "Nhật ký vấn đề (issue log), ghi mỗi vấn đề cùng người phụ trách, trạng thái và ngày dự kiến giải quyết." },
        { en: "The stakeholder register, which records each stakeholder's expectations and level of influence.", vi: "Sổ đăng ký bên liên quan, ghi kỳ vọng và mức độ ảnh hưởng của từng bên." },
        { en: "The risk register, which records each threat and opportunity with its probability and impact.", vi: "Sổ rủi ro, ghi từng mối đe dọa và cơ hội cùng xác suất và tác động." },
        { en: "The requirements traceability matrix, which links each requirement to deliverables and test cases.", vi: "Ma trận truy vết yêu cầu (RTM), liên kết mỗi yêu cầu với sản phẩm bàn giao và ca kiểm thử." }
      ],
      a: 3,
      exp: "Đáp án đúng: RTM nối từng yêu cầu với nguồn gốc, thiết kế, sản phẩm bàn giao và ca kiểm thử nên cho thấy ngay phần nào bị ảnh hưởng khi một yêu cầu thay đổi hoặc bị bỏ. Nhật ký vấn đề theo dõi vấn đề phát sinh, không truy vết yêu cầu. Sổ đăng ký bên liên quan ghi thông tin về con người. Sổ rủi ro quản lý bất định, không liên kết yêu cầu với sản phẩm."
    },
    {
      id: "R47", domain: "process", area: "scope", topic: "Quan sát để thu thập yêu cầu",
      q: {
        en: "Interviews suggest that clerks follow the documented procedure, but the analyst suspects they use unofficial workarounds. The analyst needs to understand how the work is really done. Which technique fits BEST?",
        vi: "Các cuộc phỏng vấn cho thấy nhân viên làm đúng quy trình văn bản, nhưng chuyên viên phân tích nghi họ dùng cách làm không chính thức. Chuyên viên cần hiểu công việc thực sự được làm ra sao. Kỹ thuật nào phù hợp nhất?"
      },
      opts: [
        { en: "A questionnaire sent to all clerks across branches so that the sample is large enough to be reliable.", vi: "Một bảng câu hỏi gửi cho toàn bộ nhân viên ở các chi nhánh để mẫu đủ lớn và đáng tin cậy." },
        { en: "A focus group of clerks and supervisors, in which they discuss how the procedure should ideally work.", vi: "Một nhóm tập trung gồm nhân viên và giám sát, nơi họ thảo luận quy trình lý tưởng nên vận hành thế nào." },
        { en: "Observation or job shadowing, where the analyst watches clerks perform their work in the real environment.", vi: "Quan sát hoặc đi theo làm cùng (job shadowing), chuyên viên xem nhân viên thực hiện công việc trong môi trường thực." },
        { en: "Benchmarking the procedure against those of competitors to identify practices that clerks should adopt.", vi: "So sánh chuẩn (benchmarking) quy trình với đối thủ để xác định cách làm mà nhân viên nên áp dụng." }
      ],
      a: 2,
      exp: "Đáp án đúng: quan sát trực tiếp cho thấy cách làm thật, kể cả các lối tắt mà người ta không nêu ra khi được hỏi. Bảng câu hỏi vẫn dựa vào lời tự khai nên không lộ cách làm không chính thức. Nhóm tập trung bàn về cách lý tưởng chứ không phải thực tế. Benchmarking so với bên ngoài, không làm rõ cách làm hiện tại."
    },
    {
      id: "R48", domain: "process", area: "scope", topic: "Phát biểu phạm vi: hạng mục loại trừ",
      q: {
        en: "Halfway through delivery, the customer expects a mobile app to come with the web portal. The scope statement never mentions mobile. Which scope statement element would have BEST prevented this misunderstanding?",
        vi: "Đến giữa giai đoạn triển khai, khách hàng kỳ vọng có ứng dụng di động đi kèm cổng web. Bản phát biểu phạm vi không hề nhắc đến di động. Thành phần nào của bản phát biểu phạm vi sẽ ngăn hiểu lầm này tốt nhất?"
      },
      opts: [
        { en: "Detailed acceptance criteria for each page of the web portal, including expected load times.", vi: "Tiêu chí nghiệm thu chi tiết cho từng trang của cổng web, kể cả thời gian tải dự kiến." },
        { en: "A list of project constraints describing the fixed budget, delivery date and available staff.", vi: "Danh sách ràng buộc dự án mô tả ngân sách cố định, ngày giao và nhân sự hiện có." },
        { en: "A list of assumptions about the expected number of concurrent users and the hosting environment for the portal.", vi: "Danh sách giả định về số người dùng đồng thời dự kiến và môi trường lưu trữ của cổng." },
        { en: "An explicit list of project exclusions that states clearly which deliverables are not part of the work.", vi: "Danh sách loại trừ của dự án nêu rõ những sản phẩm bàn giao nào không thuộc phạm vi công việc." }
      ],
      a: 3,
      exp: "Đáp án đúng: hạng mục loại trừ (exclusions) nêu rõ cái gì không làm, nên khách hàng không thể ngầm hiểu có ứng dụng di động. Tiêu chí nghiệm thu cổng web chỉ nói về cổng web. Ràng buộc nói về giới hạn ngân sách, thời gian, nhân sự. Giả định nói về điều coi là đúng như số người dùng, không chốt ranh giới sản phẩm."
    },
    {
      id: "R49", domain: "process", area: "scope", topic: "Phạm vi sản phẩm và phạm vi dự án",
      q: {
        en: "A team delivered every feature in the requirements document, yet the sponsor says the project is not finished because training, data migration and user guides are missing. Which statement BEST explains the gap?",
        vi: "Một nhóm đã giao mọi tính năng trong tài liệu yêu cầu, nhưng nhà tài trợ nói dự án chưa xong vì thiếu đào tạo, di chuyển dữ liệu và hướng dẫn sử dụng. Nhận định nào giải thích khoảng trống này tốt nhất?"
      },
      opts: [
        { en: "Product scope and project scope are identical, so the team should simply have raised a change request earlier.", vi: "Phạm vi sản phẩm và phạm vi dự án là một, nên nhóm chỉ cần nộp yêu cầu thay đổi sớm hơn." },
        { en: "Product scope means the features; project scope is all work needed to deliver them, and only features were tracked.", vi: "Phạm vi sản phẩm là các tính năng; phạm vi dự án là toàn bộ công việc để giao chúng, và chỉ các tính năng được theo dõi." },
        { en: "Training and migration are always outside project scope, so the sponsor is expecting work that was never planned.", vi: "Đào tạo và di chuyển dữ liệu luôn nằm ngoài phạm vi dự án, nên nhà tài trợ đang kỳ vọng việc chưa từng được lập kế hoạch." },
        { en: "Project scope only covers management work such as planning and reporting, so the missing items belong to operations.", vi: "Phạm vi dự án chỉ gồm công việc quản lý như lập kế hoạch và báo cáo, nên phần còn thiếu thuộc về vận hành." }
      ],
      a: 1,
      exp: "Đáp án đúng: phạm vi sản phẩm (product scope) là tính năng và đặc điểm của sản phẩm, còn phạm vi dự án (project scope) là toàn bộ công việc cần làm để giao sản phẩm đó, gồm cả đào tạo, di chuyển dữ liệu, tài liệu. Hai khái niệm không đồng nhất. Nói đào tạo luôn ngoài phạm vi là không đúng, tùy thỏa thuận. Phạm vi dự án không chỉ gồm công việc quản lý mà gồm cả công việc tạo ra sản phẩm."
    },
    {
      id: "R50", domain: "process", area: "scope", topic: "Chia nhỏ user story theo lát cắt dọc",
      q: {
        en: "An epic titled Customer can pay for an order is estimated at 40 points and is too large for a sprint. How should the team split it?",
        vi: "Một epic có tên Khách hàng thanh toán đơn hàng được ước tính 40 điểm và quá lớn cho một sprint. Nhóm nên chia nhỏ thế nào?"
      },
      opts: [
        { en: "By technical layer: one story for the screens, one for the services and one for the database tables.", vi: "Theo lớp kỹ thuật: một story cho màn hình, một cho dịch vụ và một cho các bảng cơ sở dữ liệu." },
        { en: "By role: one story per team member, so each person owns an equal share of the epic.", vi: "Theo vai trò: mỗi thành viên một story để mỗi người nhận phần việc đều nhau trong epic." },
        { en: "Into thin vertical slices that each work end to end, for example paying by card in one currency first.", vi: "Thành các lát cắt dọc mỏng, mỗi lát chạy được từ đầu đến cuối, ví dụ trước hết thanh toán thẻ bằng một loại tiền." },
        { en: "By phase: one story for design, one for coding and one for testing, completed in that order.", vi: "Theo giai đoạn: một story cho thiết kế, một cho lập trình và một cho kiểm thử, hoàn thành theo thứ tự đó." }
      ],
      a: 2,
      exp: "Đáp án đúng: cắt dọc (vertical slice) tạo ra các story nhỏ vẫn mang lại giá trị chạy được từ giao diện đến dữ liệu, có thể demo và lấy phản hồi trong mỗi sprint. Chia theo lớp kỹ thuật không tạo giá trị dùng được cho đến khi ghép đủ. Chia theo người làm story thành danh sách việc cá nhân, không phải giá trị. Chia theo giai đoạn quay lại kiểu thác nước, phản hồi đến rất muộn."
    },
    {
      id: "R51", domain: "process", area: "scope", topic: "Sản phẩm khả dụng tối thiểu (MVP)",
      q: {
        en: "A start-up is entering an uncertain market. The sponsor insists on building all 60 planned features before any customer sees the product. What should the agile project manager recommend?",
        vi: "Một công ty khởi nghiệp bước vào thị trường nhiều bất định. Nhà tài trợ khăng khăng xây đủ 60 tính năng dự kiến trước khi khách hàng nào nhìn thấy sản phẩm. Quản lý dự án agile nên khuyến nghị gì?"
      },
      opts: [
        { en: "Release a minimum viable product with the core features first, and use real user feedback to decide what to build next.", vi: "Phát hành sản phẩm khả dụng tối thiểu với các tính năng cốt lõi trước, và dùng phản hồi thực của người dùng để quyết định làm gì tiếp." },
        { en: "Build all 60 features first, because releasing a partial product would damage the brand and confuse early customers.", vi: "Xây đủ 60 tính năng trước, vì phát hành sản phẩm dang dở sẽ hại thương hiệu và làm khách hàng ban đầu bối rối." },
        { en: "Spend several months on detailed requirements to remove the uncertainty before any development work begins.", vi: "Dành vài tháng làm yêu cầu chi tiết để loại bỏ bất định trước khi bắt đầu bất kỳ công việc phát triển nào." },
        { en: "Release all 60 features at once but reduce testing, so that the product reaches customers as fast as possible.", vi: "Phát hành cả 60 tính năng cùng lúc nhưng giảm kiểm thử để sản phẩm đến tay khách hàng nhanh nhất." }
      ],
      a: 0,
      exp: "Đáp án đúng: MVP cho phép kiểm chứng giả định thị trường sớm bằng phản hồi thật, tránh đầu tư vào tính năng không ai cần, phù hợp khi bất định cao. Xây đủ rồi mới ra mắt dồn rủi ro vào cuối. Ngồi viết yêu cầu chi tiết hàng tháng không xóa được bất định thị trường, chỉ phản hồi thật mới làm được. Giảm kiểm thử để chạy nhanh hạ chất lượng và tăng rủi ro."
    },
    {
      id: "R52", domain: "process", area: "scope", topic: "Thành phần đường cơ sở phạm vi",
      q: {
        en: "Which set of documents together forms the scope baseline of a project?",
        vi: "Bộ tài liệu nào cùng tạo nên đường cơ sở phạm vi (scope baseline) của dự án?"
      },
      opts: [
        { en: "The approved project scope statement, the work breakdown structure and the WBS dictionary.", vi: "Bản phát biểu phạm vi dự án đã duyệt, cấu trúc phân rã công việc (WBS) và từ điển WBS." },
        { en: "The project charter, the stakeholder register and the approved requirements documentation.", vi: "Điều lệ dự án, sổ đăng ký bên liên quan và tài liệu yêu cầu đã duyệt." },
        { en: "The requirements documentation, the requirements traceability matrix and the product backlog.", vi: "Tài liệu yêu cầu, ma trận truy vết yêu cầu và product backlog." },
        { en: "The work breakdown structure, the activity list and the schedule baseline once approved.", vi: "Cấu trúc phân rã công việc, danh sách hoạt động và đường cơ sở tiến độ sau khi được duyệt." }
      ],
      a: 0,
      exp: "Đáp án đúng: đường cơ sở phạm vi gồm bản phát biểu phạm vi đã duyệt, WBS và từ điển WBS; mọi thay đổi phải qua kiểm soát thay đổi tích hợp. Điều lệ, sổ bên liên quan và tài liệu yêu cầu là đầu vào hoặc tài liệu dự án khác, không thuộc baseline. Tài liệu yêu cầu, RTM và backlog cũng là tài liệu hỗ trợ. Danh sách hoạt động và đường cơ sở tiến độ thuộc quản lý tiến độ, không phải baseline phạm vi."
    },
    {
      id: "R53", domain: "process", area: "scope", topic: "Spike cho yêu cầu chưa rõ",
      q: {
        en: "During refinement the team finds a story that requires integrating with a third-party API nobody has used. The team cannot estimate it. What is the BEST approach?",
        vi: "Trong buổi tinh chỉnh backlog, nhóm gặp một story cần tích hợp với API bên thứ ba mà chưa ai dùng. Nhóm không thể ước tính. Cách tốt nhất là gì?"
      },
      opts: [
        { en: "Assign a very large estimate with a safety buffer and pull the story into the next sprint as planned.", vi: "Gán ước tính rất lớn kèm đệm an toàn và đưa story vào sprint tới như kế hoạch." },
        { en: "Ask the product owner to delete the story from the backlog until someone on the team knows the API.", vi: "Đề nghị product owner xóa story khỏi backlog cho đến khi có người trong nhóm biết API." },
        { en: "Run a short time-boxed spike to learn about the API, then estimate the story with the knowledge gained.", vi: "Chạy một spike ngắn có giới hạn thời gian để tìm hiểu API, rồi ước tính story với hiểu biết thu được." },
        { en: "Start building the story right away and estimate it afterwards during the sprint retrospective.", vi: "Bắt tay làm story ngay và ước tính sau đó trong buổi retrospective của sprint." }
      ],
      a: 2,
      exp: "Đáp án đúng: spike là một hoạt động ngắn, có giới hạn thời gian để nghiên cứu hoặc thử nghiệm, giảm bất định trước khi ước tính. Gán số lớn có đệm là đoán mò và làm hỏng dữ liệu velocity. Xóa story khỏi backlog làm mất yêu cầu có giá trị. Làm trước, ước tính sau ở retrospective đảo ngược quy trình, không giúp lập kế hoạch."
    },
    {
      id: "R54", domain: "process", area: "scope", topic: "Bản đồ user story (story mapping)",
      q: {
        en: "A product owner has a flat backlog of 120 stories. The team struggles to see the user journey and to decide what the first release should contain. Which technique helps MOST?",
        vi: "Một product owner có backlog phẳng 120 story. Nhóm khó nhìn ra hành trình người dùng và khó quyết định bản phát hành đầu tiên nên có gì. Kỹ thuật nào giúp nhiều nhất?"
      },
      opts: [
        { en: "Sort the backlog by story point size so that the smallest stories are delivered first for quick wins.", vi: "Sắp xếp backlog theo số điểm story để các story nhỏ nhất được giao trước nhằm có thành quả nhanh." },
        { en: "Build a user story map along the user journey and slice it horizontally to identify the first release.", vi: "Dựng bản đồ user story theo hành trình người dùng và cắt ngang để xác định bản phát hành đầu tiên." },
        { en: "Group the stories by technical component and give each component to a separate sub-team.", vi: "Nhóm story theo thành phần kỹ thuật và giao mỗi thành phần cho một nhóm con riêng." },
        { en: "Ask every stakeholder to vote on a favourite story and release the stories in the order of votes.", vi: "Yêu cầu mỗi bên liên quan bình chọn một story yêu thích và phát hành các story theo thứ tự số phiếu." }
      ],
      a: 1,
      exp: "Đáp án đúng: bản đồ story sắp xếp story theo các bước hành trình người dùng (trục ngang) và độ ưu tiên (trục dọc), rồi cắt thành các bản phát hành có ý nghĩa, giúp thấy bức tranh tổng thể. Sắp theo kích thước ưu tiên việc nhỏ chứ không theo giá trị. Chia theo thành phần kỹ thuật làm mất cái nhìn từ góc độ người dùng. Bình chọn một story không tạo ra bản phát hành mạch lạc."
    },
    {
      id: "R55", domain: "process", area: "scope", topic: "Kế hoạch quản lý yêu cầu",
      q: {
        en: "At the start of a predictive project, stakeholders disagree on how requirements will be prioritised, tracked and changed. What should the project manager do BEFORE collecting requirements?",
        vi: "Khi bắt đầu dự án dự đoán, các bên liên quan bất đồng về cách ưu tiên, theo dõi và thay đổi yêu cầu. Quản lý dự án nên làm gì TRƯỚC khi thu thập yêu cầu?"
      },
      opts: [
        { en: "Start collecting requirements now and agree on the rules for tracking and changes once the list is long enough.", vi: "Bắt đầu thu thập yêu cầu ngay và thống nhất quy tắc theo dõi, thay đổi khi danh sách đã đủ dài." },
        { en: "Wait for the first change request to arrive and then ask the change control board to define the process.", vi: "Chờ yêu cầu thay đổi đầu tiên xuất hiện rồi đề nghị hội đồng kiểm soát thay đổi định nghĩa quy trình." },
        { en: "Use the scope baseline to define how the requirements will be tracked and approved when they change.", vi: "Dùng đường cơ sở phạm vi để xác định cách theo dõi và phê duyệt yêu cầu khi chúng thay đổi." },
        { en: "Agree a requirements management plan that defines how requirements are analysed, prioritised, tracked and changed.", vi: "Thống nhất kế hoạch quản lý yêu cầu quy định cách phân tích, ưu tiên, theo dõi và thay đổi yêu cầu." }
      ],
      a: 3,
      exp: "Đáp án đúng: kế hoạch quản lý yêu cầu (requirements management plan) được lập trước, chốt cách phân tích, ghi chép, ưu tiên, truy vết và thay đổi yêu cầu để các bên cùng theo. Thu thập trước rồi bàn quy tắc sau dễ gây xung đột và dữ liệu lộn xộn. Chờ thay đổi đầu tiên là thụ động. Đường cơ sở phạm vi chưa tồn tại ở bước này vì nó được tạo sau khi có yêu cầu."
    },
    {
      id: "R56", domain: "process", area: "scope", topic: "Phân tích giá trị (value analysis)",
      q: {
        en: "A customer asks for an expensive stainless-steel housing. The team wants to examine the function the housing must perform and find a cheaper way to provide it. Which technique is the team using?",
        vi: "Khách hàng yêu cầu vỏ máy bằng thép không gỉ đắt tiền. Nhóm muốn xem xét chức năng mà vỏ máy phải đảm nhiệm và tìm cách rẻ hơn để đáp ứng. Nhóm đang dùng kỹ thuật nào?"
      },
      opts: [
        { en: "Benchmarking, comparing the housing with those of competing products to copy their material choices.", vi: "So sánh chuẩn (benchmarking), so vỏ máy với sản phẩm cạnh tranh để sao chép lựa chọn vật liệu của họ." },
        { en: "Affinity diagramming, grouping the customer's ideas about the housing into related categories.", vi: "Biểu đồ tương đồng (affinity), gom các ý tưởng của khách hàng về vỏ máy thành những nhóm liên quan." },
        { en: "Value analysis, examining the function required against its cost to find a less costly alternative.", vi: "Phân tích giá trị (value analysis), xem xét chức năng cần có so với chi phí để tìm phương án rẻ hơn." },
        { en: "Document analysis, reviewing the existing contracts and specifications to extract the housing requirement.", vi: "Phân tích tài liệu, rà soát hợp đồng và đặc tả hiện có để rút ra yêu cầu về vỏ máy." }
      ],
      a: 2,
      exp: "Đáp án đúng: phân tích giá trị (value analysis/value engineering) so chức năng cần thiết với chi phí để tìm phương án tiết kiệm hơn mà vẫn đạt chức năng. Benchmarking so với sản phẩm khác, không xét chức năng so với chi phí. Affinity chỉ phân nhóm ý tưởng. Phân tích tài liệu trích yêu cầu từ tài liệu có sẵn, không tìm phương án thay thế."
    },
    {
      id: "R57", domain: "process", area: "scope", topic: "Lộ trình phát hành và linh hoạt phạm vi",
      q: {
        en: "A regulatory deadline in ten weeks cannot move. The backlog holds about 30% more work than the team can finish by then. What should the agile project manager do?",
        vi: "Một hạn chót theo quy định trong mười tuần không thể dời. Backlog có khối lượng nhiều hơn khoảng 30% so với khả năng nhóm hoàn thành. Quản lý dự án agile nên làm gì?"
      },
      opts: [
        { en: "Ask the sponsor to move the regulatory deadline, since the backlog is larger than the team can deliver.", vi: "Đề nghị nhà tài trợ dời hạn theo quy định vì backlog lớn hơn khả năng giao của nhóm." },
        { en: "Plan sustained overtime for the final weeks so that the full backlog can be delivered by the date.", vi: "Lên kế hoạch làm thêm giờ kéo dài ở các tuần cuối để giao đủ backlog đúng hạn." },
        { en: "Keep the full scope and shorten testing in each sprint so that all the items are technically finished.", vi: "Giữ nguyên phạm vi và rút ngắn kiểm thử mỗi sprint để mọi hạng mục xong về mặt kỹ thuật." },
        { en: "Fix the date and quality, deliver highest-value items first and agree with the sponsor which items drop.", vi: "Cố định ngày và chất lượng, giao hạng mục giá trị cao nhất trước và thống nhất với nhà tài trợ hạng mục nào bỏ." }
      ],
      a: 3,
      exp: "Đáp án đúng: khi thời gian và chất lượng cố định thì phạm vi là biến linh hoạt: giao phần giá trị cao nhất trước và thỏa thuận minh bạch phần bỏ. Hạn theo quy định không dời được nên không thể yêu cầu dời. Làm thêm giờ kéo dài không bền vững và phá hủy năng suất. Cắt kiểm thử làm giảm chất lượng, dễ vi phạm chính quy định."
    },
    {
      id: "R58", domain: "process", area: "scope", topic: "Vòng đời lặp và tăng trưởng",
      q: {
        en: "A team delivers working increments every three weeks, and each cycle refines the details of the remaining requirements using customer feedback. How is scope managed in this iterative approach?",
        vi: "Một nhóm giao các phần chạy được mỗi ba tuần, và mỗi chu kỳ tinh chỉnh chi tiết các yêu cầu còn lại dựa trên phản hồi khách hàng. Phạm vi được quản lý thế nào trong cách tiếp cận lặp này?"
      },
      opts: [
        { en: "The high-level scope is agreed up front, while detailed scope is elaborated in each iteration as feedback arrives.", vi: "Phạm vi cấp cao được thống nhất từ đầu, còn phạm vi chi tiết được làm rõ trong mỗi vòng lặp khi có phản hồi." },
        { en: "All detailed scope is fixed in the first phase, and later feedback is rejected unless the board approves a change.", vi: "Toàn bộ phạm vi chi tiết được chốt ở giai đoạn đầu, phản hồi sau đó bị từ chối trừ khi hội đồng duyệt thay đổi." },
        { en: "Scope is not defined at all until the final iteration, when the team documents what has been built.", vi: "Phạm vi không được xác định cho đến vòng lặp cuối, khi nhóm ghi tài liệu về những gì đã xây." },
        { en: "Each iteration has its own sponsor, and the scope of the project is whatever the latest sponsor approves.", vi: "Mỗi vòng lặp có nhà tài trợ riêng, và phạm vi dự án là bất cứ điều gì nhà tài trợ mới nhất duyệt." }
      ],
      a: 0,
      exp: "Đáp án đúng: ở vòng đời lặp (iterative), tầm nhìn và phạm vi cấp cao được chốt sớm, chi tiết được làm rõ dần qua từng chu kỳ nhờ phản hồi. Chốt toàn bộ chi tiết ngay từ đầu là cách của vòng đời dự đoán. Không định nghĩa phạm vi cho đến cuối là không có điều khiển và rủi ro rất cao. Mỗi vòng lặp một nhà tài trợ làm phạm vi mất nhất quán."
    },
    {
      id: "R59", domain: "process", area: "scope", topic: "Mô hình Kano",
      q: {
        en: "A product team wants to classify candidate features into basic expectations, performance features and delighters, based on a customer survey. Which technique should the project manager facilitate?",
        vi: "Một nhóm sản phẩm muốn phân loại các tính năng ứng viên thành kỳ vọng cơ bản, tính năng hiệu suất và tính năng gây thích thú, dựa trên khảo sát khách hàng. Quản lý dự án nên điều phối kỹ thuật nào?"
      },
      opts: [
        { en: "MoSCoW analysis, which sorts the features by how necessary each one is to meet the release deadline.", vi: "Phân tích MoSCoW, sắp xếp tính năng theo mức cần thiết của từng cái để đạt hạn phát hành." },
        { en: "Kano analysis, which classifies features by the customer satisfaction each one is expected to create.", vi: "Phân tích Kano, phân loại tính năng theo mức hài lòng mà mỗi tính năng dự kiến tạo ra cho khách hàng." },
        { en: "Pareto analysis, which ranks the features by the number of defects reported against each of them.", vi: "Phân tích Pareto, xếp hạng tính năng theo số lỗi được báo cáo trên mỗi tính năng." },
        { en: "Weighted scoring, which ranks the features purely by their development cost and the effort required.", vi: "Chấm điểm có trọng số, xếp hạng tính năng thuần túy theo chi phí phát triển và công sức cần bỏ ra." }
      ],
      a: 1,
      exp: "Đáp án đúng: mô hình Kano phân loại tính năng thành cơ bản, hiệu suất và gây thích thú dựa trên tác động tới sự hài lòng của khách hàng. MoSCoW xếp theo mức cần thiết cho bản phát hành, không đo cảm nhận của khách. Pareto xếp theo tần suất nguyên nhân hoặc lỗi. Chấm điểm có trọng số dùng nhiều tiêu chí, không riêng chi phí, và không phân loại theo nhóm Kano."
    },
    {
      id: "B13", domain: "process", area: "scope", topic: "Phạm vi bám theo business case",
      q: {
        en: "Midway through a project, a competitor launches a rival product and the sponsor asks the project manager to add several new features. What should the project manager do FIRST?",
        vi: "Giữa dự án, một đối thủ ra mắt sản phẩm cạnh tranh và nhà tài trợ đề nghị quản lý dự án thêm nhiều tính năng mới. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Assess the request against the business case and benefits, then send it through change control.", vi: "Đánh giá yêu cầu so với business case và lợi ích, rồi đưa qua kiểm soát thay đổi." },
        { en: "Add the features to the scope at once, because the sponsor is senior and the market situation is urgent.", vi: "Thêm ngay các tính năng vào phạm vi vì nhà tài trợ là cấp cao và tình hình thị trường cấp bách." },
        { en: "Decline the request because the scope baseline is approved and no change is allowed after planning.", vi: "Từ chối yêu cầu vì đường cơ sở phạm vi đã duyệt và không được thay đổi sau khi lập kế hoạch." },
        { en: "Recommend cancelling the project, since the competitor launch means the original business case is invalid.", vi: "Đề xuất hủy dự án vì đối thủ ra mắt đồng nghĩa business case ban đầu không còn hiệu lực." }
      ],
      a: 0,
      exp: "Đáp án đúng: thay đổi từ môi trường bên ngoài cần được phân tích tác động tới business case, lợi ích và mục tiêu chiến lược, rồi đi qua kiểm soát thay đổi để nhà tài trợ quyết định có thông tin. Thêm ngay không phân tích bỏ qua quy trình. Từ chối vì baseline đã duyệt là cứng nhắc, baseline có thể đổi qua kiểm soát thay đổi. Đề xuất hủy dự án là kết luận vội khi chưa đánh giá."
    },
    {
      id: "P40", domain: "process", area: "schedule", topic: "Ước tính có đệm ngầm",
      q: {
        en: "A developer's estimates are consistently about 50% above past actuals because he hides a buffer in every task. He then finishes early and stays idle. What should you do?",
        vi: "Ước tính của một lập trình viên luôn cao hơn thực tế quá khứ khoảng 50% vì anh giấu một khoản đệm trong mỗi việc. Sau đó anh xong sớm và ngồi không. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Cut all of his estimates by 50% without discussing it, so that the plan matches historical actuals.", vi: "Cắt toàn bộ ước tính của anh 50% mà không trao đổi, để kế hoạch khớp số liệu thực tế quá khứ." },
        { en: "Review the history with him, explain that reserves are held at project level, and ask for honest estimates.", vi: "Cùng anh xem lại dữ liệu quá khứ, giải thích dự phòng được quản lý ở cấp dự án và đề nghị ước tính trung thực." },
        { en: "Accept the estimates as they are, since the developer knows his own work better than anybody else does.", vi: "Chấp nhận ước tính như hiện có vì lập trình viên hiểu công việc của mình hơn bất kỳ ai." },
        { en: "Replace him on the estimating work with a more optimistic colleague whose figures match the history.", vi: "Thay anh ra khỏi việc ước tính bằng một đồng nghiệp lạc quan hơn có số liệu khớp với quá khứ." }
      ],
      a: 1,
      exp: "Đáp án đúng: trao đổi dựa trên dữ liệu, giải thích rằng dự phòng nên minh bạch và quản lý tập trung (contingency/management reserve), khuyến khích ước tính trung thực và xây dựng niềm tin. Cắt ước tính mà không bàn bỏ qua ý kiến người làm và có thể gây thiếu thời gian thật. Chấp nhận nguyên trạng làm kế hoạch dư thừa thời gian. Thay người chỉ né vấn đề và gây ức chế."
    },
    {
      id: "P41", domain: "people", area: "schedule", topic: "Báo trễ muộn: an toàn tâm lý",
      q: {
        en: "A team member realised two weeks ago that her task would slip, but she only mentions it today. The delay affects a milestone. What is the BEST response?",
        vi: "Một thành viên nhận ra hai tuần trước rằng việc của cô sẽ trễ, nhưng hôm nay cô mới nói. Sự chậm trễ ảnh hưởng một cột mốc. Phản hồi tốt nhất là gì?"
      },
      opts: [
        { en: "Issue a formal warning for not reporting earlier, so that the rest of the team learns to report problems.", vi: "Cảnh cáo chính thức vì không báo sớm hơn, để những người còn lại học cách báo vấn đề." },
        { en: "Reassign the task now and keep her off any critical work in the future to protect the milestone dates.", vi: "Giao lại việc ngay và không cho cô làm việc quan trọng nữa để bảo vệ các ngày cột mốc." },
        { en: "Assess the schedule impact together, thank her for speaking up, and make early reporting safe for everyone.", vi: "Cùng đánh giá tác động tiến độ, cảm ơn cô đã lên tiếng và tạo môi trường an toàn để báo sớm cho mọi người." },
        { en: "Keep the delay inside the team and try to recover the time before the next status report is due.", vi: "Giữ sự chậm trễ trong nội bộ nhóm và cố bù thời gian trước kỳ báo cáo tình hình tới." }
      ],
      a: 2,
      exp: "Đáp án đúng: tập trung vào đánh giá tác động và xử lý, ghi nhận việc cô lên tiếng, và xây dựng an toàn tâm lý để vấn đề được báo sớm hơn trong tương lai. Cảnh cáo chính thức sẽ khiến mọi người giấu vấn đề nhiều hơn. Loại cô khỏi việc quan trọng là trừng phạt và không giải quyết gốc rễ. Giấu sự chậm trễ khỏi báo cáo thiếu minh bạch, vi phạm nguyên tắc giao tiếp trung thực."
    },
    {
      id: "P42", domain: "process", area: "schedule", topic: "Bàn giao giữa hai nhóm bị trễ",
      q: {
        en: "Two feature teams blame each other for repeated late handoffs of a shared component. Each team says its own work is on time. What should you do?",
        vi: "Hai nhóm tính năng đổ lỗi cho nhau về việc bàn giao thành phần dùng chung liên tục trễ. Mỗi nhóm nói phần việc của mình đúng hạn. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Escalate to both functional managers immediately and ask them to decide which team is responsible for the delays.", vi: "Leo thang ngay lên hai trưởng bộ phận chức năng và đề nghị họ quyết định nhóm nào chịu trách nhiệm về sự chậm trễ." },
        { en: "Report the delays in the status report as the fault of the team whose deliverable is more often late.", vi: "Báo cáo sự chậm trễ trong báo cáo tình hình là lỗi của nhóm có sản phẩm bàn giao trễ thường xuyên hơn." },
        { en: "Move the shared component to one team entirely and tell the other team to stop working on it.", vi: "Chuyển hoàn toàn thành phần dùng chung cho một nhóm và bảo nhóm kia ngừng làm." },
        { en: "Bring both team leads together to map the handoff, agree on interfaces and dates, and track the agreement.", vi: "Họp hai trưởng nhóm để vẽ lại luồng bàn giao, thống nhất giao diện và ngày giao, rồi theo dõi thỏa thuận." }
      ],
      a: 3,
      exp: "Đáp án đúng: PM đóng vai trò điều phối, cùng hai nhóm làm rõ quy trình bàn giao, thống nhất giao diện, ngày giao và tiêu chí, rồi theo dõi; đây là giải quyết vấn đề dựa trên hợp tác. Leo thang ngay là quá sớm khi chưa thử tự giải quyết. Quy lỗi trong báo cáo làm xung đột tăng lên. Dồn việc cho một nhóm là quyết định áp đặt, không giải quyết nguyên nhân bàn giao."
    },
    {
      id: "P43", domain: "process", area: "schedule", topic: "Planning poker và hiệu ứng neo",
      q: {
        en: "In planning poker, the junior developers always choose the same card as the senior architect, who speaks first about each story. How should the facilitator respond?",
        vi: "Trong planning poker, các lập trình viên trẻ luôn chọn cùng lá bài với kiến trúc sư cấp cao, người luôn phát biểu trước về mỗi story. Người điều phối nên ứng xử thế nào?"
      },
      opts: [
        { en: "Let the architect estimate alone from now on, since the architect has the most experience on the team.", vi: "Từ nay để kiến trúc sư tự ước tính vì người này có nhiều kinh nghiệm nhất nhóm." },
        { en: "Average all of the cards after the discussion so that no individual opinion has too much influence.", vi: "Lấy trung bình mọi lá bài sau thảo luận để không ý kiến cá nhân nào có ảnh hưởng quá lớn." },
        { en: "Have everyone reveal cards at once, then ask the highest and lowest estimators to explain why.", vi: "Yêu cầu mọi người lật bài cùng lúc, rồi mời người ước tính cao nhất và thấp nhất giải thích lý do." },
        { en: "Ask the junior developers to estimate first and out loud so that the architect hears their views early.", vi: "Yêu cầu lập trình viên trẻ ước tính trước và nói to để kiến trúc sư nghe được quan điểm của họ sớm." }
      ],
      a: 2,
      exp: "Đáp án đúng: lật bài đồng thời tránh hiệu ứng neo (anchoring), rồi thảo luận lý do ở hai đầu giúp lộ ra giả định và hiểu biết khác nhau, nhờ đó ước tính tốt hơn. Để một người ước tính phá vỡ tính cộng tác và mất góc nhìn của cả nhóm. Lấy trung bình bỏ qua thảo luận và vẫn che lấp thông tin. Nói to trước lại làm nảy sinh neo mới theo hướng khác."
    },
    {
      id: "P44", domain: "people", area: "schedule", topic: "Tinh thần sau nhiều lần trễ",
      q: {
        en: "After the third re-plan in four months, the team no longer believes in the dates. Morale is low. What should the project manager do?",
        vi: "Sau lần lập lại kế hoạch thứ ba trong bốn tháng, nhóm không còn tin vào các mốc ngày. Tinh thần thấp. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Hold a session with the team to find root causes, re-estimate with actual data and agree a plan they own.", vi: "Họp với nhóm để tìm nguyên nhân gốc, ước tính lại bằng dữ liệu thực tế và thống nhất kế hoạch mà nhóm làm chủ." },
        { en: "Announce stricter deadlines with weekly reviews of individual performance to restore accountability.", vi: "Công bố hạn chót chặt hơn kèm đánh giá hiệu suất cá nhân hằng tuần để lấy lại trách nhiệm." },
        { en: "Offer a bonus for hitting the existing dates so that the motivation returns without changing the plan.", vi: "Thưởng nếu đạt các mốc ngày hiện có để động lực quay lại mà không phải đổi kế hoạch." },
        { en: "Ask the sponsor to announce the new dates to the team so that the message comes from higher authority.", vi: "Đề nghị nhà tài trợ công bố các mốc ngày mới cho nhóm để thông điệp đến từ cấp cao hơn." }
      ],
      a: 0,
      exp: "Đáp án đúng: tìm nguyên nhân gốc cùng nhóm, ước tính lại bằng dữ liệu thật và để nhóm làm chủ kế hoạch sẽ khôi phục niềm tin và cam kết. Siết hạn chót và kiểm tra cá nhân tăng áp lực mà không xử lý nguyên nhân. Thưởng cho mốc ngày không thực tế không giải quyết vấn đề. Nhà tài trợ công bố ngày mới là áp đặt từ trên xuống, nhóm vẫn không tin."
    },
    {
      id: "R60", domain: "process", area: "schedule", topic: "Kế hoạch quản lý tiến độ",
      q: {
        en: "Which content belongs in the schedule management plan?",
        vi: "Nội dung nào thuộc về kế hoạch quản lý tiến độ (schedule management plan)?"
      },
      opts: [
        { en: "The list of activities with their attributes, durations and the resources needed to perform each one.", vi: "Danh sách hoạt động cùng thuộc tính, thời lượng và nguồn lực cần để thực hiện từng hoạt động." },
        { en: "The names of the people assigned to every activity, together with their availability calendars.", vi: "Tên những người được giao cho mỗi hoạt động, cùng lịch sẵn sàng của họ." },
        { en: "The dates of the major milestones that the customer and the sponsor have agreed for the project.", vi: "Ngày của các cột mốc chính mà khách hàng và nhà tài trợ đã thống nhất cho dự án." },
        { en: "The scheduling method, units of measure, and variance thresholds that trigger corrective action.", vi: "Phương pháp lập tiến độ, đơn vị đo và ngưỡng chênh lệch kích hoạt hành động khắc phục." }
      ],
      a: 3,
      exp: "Đáp án đúng: kế hoạch quản lý tiến độ quy định cách lập và kiểm soát tiến độ: phương pháp và công cụ, đơn vị đo, mức chính xác, ngưỡng kiểm soát và quy tắc đo hiệu suất. Danh sách hoạt động và thuộc tính là đầu ra của quá trình xác định hoạt động. Phân công người và lịch thuộc kế hoạch nguồn lực. Ngày cột mốc nằm trong danh sách cột mốc, không phải quy tắc quản lý."
    },
    {
      id: "R61", domain: "process", area: "schedule", topic: "Ước tính theo tham số",
      q: {
        en: "Historical data show a crew of workers lays 12 square metres of tiles per worker per day. The job covers 2,400 square metres and 4 workers are available. Which duration does parametric estimating give?",
        vi: "Dữ liệu lịch sử cho thấy mỗi công nhân lát 12 mét vuông gạch mỗi ngày. Công việc rộng 2.400 mét vuông và có 4 công nhân. Ước tính theo tham số cho thời lượng nào?"
      },
      opts: [
        { en: "200 working days, because the effort of 200 worker-days is taken as the duration regardless of crew size.", vi: "200 ngày làm việc, vì công sức 200 ngày-người được lấy làm thời lượng bất kể quy mô đội." },
        { en: "50 working days, because 200 worker-days of effort are shared by the 4 workers working in parallel.", vi: "50 ngày làm việc, vì công sức 200 ngày-người được chia cho 4 công nhân làm song song." },
        { en: "600 working days, because 2,400 square metres divided by 4 workers ignores the productivity rate.", vi: "600 ngày làm việc, vì 2.400 mét vuông chia cho 4 công nhân là bỏ qua năng suất." },
        { en: "800 working days, because the effort is multiplied by the number of workers rather than divided by it.", vi: "800 ngày làm việc, vì công sức bị nhân với số công nhân thay vì chia cho số công nhân." }
      ],
      a: 1,
      exp: "Đáp án đúng: công sức = 2.400 chia 12 = 200 ngày-người; với 4 công nhân làm song song thời lượng = 200 chia 4 = 50 ngày. Đáp án 200 ngày bỏ qua việc chia cho quy mô đội. Đáp án 600 ngày chia 2.400 cho 4 mà không dùng năng suất 12. Đáp án 800 ngày nhân thay vì chia số công nhân, là sai phép toán."
    },
    {
      id: "R62", domain: "process", area: "schedule", topic: "Hoạch định cuốn chiếu (rolling wave)",
      q: {
        en: "An 18-month project has well-understood work for the first three months, but later phases depend on a technology decision not yet taken. How should the project manager plan the schedule?",
        vi: "Một dự án 18 tháng có công việc ba tháng đầu rất rõ, nhưng các giai đoạn sau phụ thuộc quyết định công nghệ chưa được đưa ra. Quản lý dự án nên lập tiến độ thế nào?"
      },
      opts: [
        { en: "Detail every activity for all 18 months now by filling the unknowns with assumptions that look reasonable.", vi: "Chi tiết hóa mọi hoạt động của cả 18 tháng ngay bây giờ bằng cách lấp phần chưa biết bằng các giả định có vẻ hợp lý." },
        { en: "Plan the near-term work in detail and the later work at a high level, then elaborate it in waves.", vi: "Lập kế hoạch chi tiết cho công việc gần và ở mức cao cho công việc xa, rồi làm rõ dần theo từng đợt." },
        { en: "Plan only the first month and wait for the technology decision before creating any schedule beyond that.", vi: "Chỉ lập kế hoạch cho tháng đầu và chờ quyết định công nghệ trước khi tạo bất kỳ tiến độ nào xa hơn." },
        { en: "Postpone all scheduling until the technology decision is made so that no plan has to be revised later.", vi: "Hoãn toàn bộ việc lập tiến độ cho đến khi có quyết định công nghệ để không phải sửa kế hoạch sau này." }
      ],
      a: 1,
      exp: "Đáp án đúng: hoạch định cuốn chiếu (rolling wave planning) là một dạng làm rõ dần: việc sắp tới chi tiết, việc xa ở mức tổng quát và chi tiết hóa khi thông tin rõ hơn. Chi tiết toàn bộ bằng giả định tạo kế hoạch giả chính xác và nhiều việc phải làm lại. Chỉ lập một tháng hoặc hoãn hoàn toàn khiến dự án thiếu tầm nhìn và không có mốc để kiểm soát."
    },
    {
      id: "R63", domain: "process", area: "schedule", topic: "Phương pháp chuỗi găng (critical chain)",
      q: {
        en: "A project manager wants to remove the padding in each task estimate and instead protect the finish date with buffers placed at the end of task chains, while also resolving resource contention. Which method fits?",
        vi: "Một quản lý dự án muốn bỏ phần đệm trong mỗi ước tính công việc và thay vào đó bảo vệ ngày kết thúc bằng các vùng đệm đặt ở cuối chuỗi công việc, đồng thời xử lý xung đột nguồn lực. Phương pháp nào phù hợp?"
      },
      opts: [
        { en: "Fast tracking, which overlaps critical tasks that would normally be performed one after the other.", vi: "Chạy song song (fast tracking), chồng lấn các việc găng vốn thường thực hiện nối tiếp nhau." },
        { en: "Crashing, which adds resources to critical activities for the least additional cost per day saved.", vi: "Nén tiến độ (crashing), thêm nguồn lực cho hoạt động găng với chi phí tăng thêm nhỏ nhất cho mỗi ngày rút ngắn." },
        { en: "Applying leads to every dependency so that successor tasks start before predecessors have finished.", vi: "Áp dụng lead cho mọi quan hệ phụ thuộc để các việc sau bắt đầu trước khi các việc trước kết thúc." },
        { en: "Critical chain method, which uses project and feeding buffers and accounts for resource constraints.", vi: "Phương pháp chuỗi găng (critical chain), dùng vùng đệm dự án và vùng đệm nhập, đồng thời tính đến hạn chế nguồn lực." }
      ],
      a: 3,
      exp: "Đáp án đúng: critical chain bỏ đệm riêng của từng việc, gom thành vùng đệm dự án và vùng đệm nhập ở cuối chuỗi, đồng thời xét xung đột nguồn lực. Fast tracking và crashing là kỹ thuật nén tiến độ, không xử lý đệm. Áp lead cho mọi quan hệ là một kiểu chồng lấn có rủi ro làm lại, không bảo vệ ngày kết thúc."
    },
    {
      id: "R64", domain: "process", area: "schedule", topic: "Cột mốc (milestone)",
      q: {
        en: "Which characteristic correctly distinguishes a milestone from a schedule activity?",
        vi: "Đặc điểm nào phân biệt đúng cột mốc (milestone) với một hoạt động trong tiến độ?"
      },
      opts: [
        { en: "A milestone has zero duration and marks a significant point or event in the schedule.", vi: "Cột mốc có thời lượng bằng không và đánh dấu một điểm hoặc sự kiện quan trọng trong tiến độ." },
        { en: "A milestone always lasts exactly one working day and must be assigned to a single named owner.", vi: "Cột mốc luôn kéo dài đúng một ngày làm việc và phải giao cho một người chịu trách nhiệm có tên." },
        { en: "A milestone always lies on the critical path and therefore always has zero total float.", vi: "Cột mốc luôn nằm trên đường găng nên luôn có tổng float bằng không." },
        { en: "A milestone consumes a dedicated resource and carries its own separate cost estimate in the budget.", vi: "Cột mốc dùng một nguồn lực riêng và có ước tính chi phí riêng trong ngân sách." }
      ],
      a: 0,
      exp: "Đáp án đúng: cột mốc không có thời lượng, không tiêu tốn nguồn lực hay chi phí, chỉ đánh dấu một điểm hoặc sự kiện quan trọng như hoàn thành một giai đoạn. Cột mốc không kéo dài một ngày và không bắt buộc có một người sở hữu riêng. Cột mốc không nhất thiết nằm trên đường găng, có thể có float. Cột mốc không dùng nguồn lực nên không có chi phí riêng."
    },
    {
      id: "R65", domain: "process", area: "schedule", topic: "Ước tính từ dưới lên",
      q: {
        en: "The team cannot estimate a 60-day work package with confidence because it contains many unfamiliar tasks. Which technique is MOST suitable?",
        vi: "Nhóm không thể tự tin ước tính một gói công việc 60 ngày vì nó chứa nhiều việc xa lạ. Kỹ thuật nào phù hợp nhất?"
      },
      opts: [
        { en: "Analogous estimating from the last project, even though that project used a different technology and team.", vi: "Ước tính tương tự từ dự án trước, dù dự án đó dùng công nghệ và nhóm khác." },
        { en: "Parametric estimating using unit rates borrowed from an unrelated project in another industry.", vi: "Ước tính theo tham số dùng đơn giá mượn từ một dự án không liên quan ở ngành khác." },
        { en: "Bottom-up estimating, decomposing the package into smaller activities and rolling up their estimates.", vi: "Ước tính từ dưới lên (bottom-up), phân rã gói thành các hoạt động nhỏ hơn rồi cộng gộp ước tính của chúng." },
        { en: "A top-down figure given by the functional manager based on overall experience with similar work.", vi: "Một con số từ trên xuống do trưởng bộ phận chức năng đưa ra dựa trên kinh nghiệm chung với công việc tương tự." }
      ],
      a: 2,
      exp: "Đáp án đúng: ước tính từ dưới lên chia nhỏ công việc xa lạ thành phần dễ ước tính hơn rồi cộng gộp, cho độ chính xác cao hơn khi có đủ thông tin chi tiết. Ước tính tương tự dựa trên dự án khác công nghệ sẽ thiếu chính xác. Tham số với đơn giá không liên quan không đáng tin. Con số từ trên xuống của quản lý cũng chỉ là cảm nhận chung."
    },
    {
      id: "R66", domain: "process", area: "schedule", topic: "Phụ thuộc bắt buộc, tùy ý, bên ngoài",
      q: {
        en: "The team chooses to build the reporting module before the analytics module because it is good practice, although nothing technically prevents the opposite order. How is this dependency classified?",
        vi: "Nhóm chọn xây mô-đun báo cáo trước mô-đun phân tích vì đó là thực hành tốt, dù về kỹ thuật không có gì ngăn thứ tự ngược lại. Quan hệ phụ thuộc này được phân loại thế nào?"
      },
      opts: [
        { en: "Mandatory dependency, because it is inherent in the nature of the work being performed.", vi: "Phụ thuộc bắt buộc, vì nó vốn có trong bản chất của công việc đang thực hiện." },
        { en: "External dependency, because the sequence relies on an activity outside the project.", vi: "Phụ thuộc bên ngoài, vì trình tự dựa vào một hoạt động nằm ngoài dự án." },
        { en: "Mandatory external dependency, because a supplier controls when the work can start.", vi: "Phụ thuộc bắt buộc bên ngoài, vì nhà cung cấp quyết định khi nào công việc có thể bắt đầu." },
        { en: "Discretionary dependency, because the order is chosen by the team and could be changed.", vi: "Phụ thuộc tùy ý (discretionary), vì thứ tự do nhóm chọn và có thể thay đổi." }
      ],
      a: 3,
      exp: "Đáp án đúng: phụ thuộc tùy ý (soft logic) là thứ tự do nhóm chọn theo thực hành tốt hoặc ưu tiên, có thể đổi khi cần nén tiến độ. Phụ thuộc bắt buộc là do bản chất công việc hoặc hợp đồng, không thể đổi thứ tự. Phụ thuộc bên ngoài liên quan đến hoạt động ngoài dự án. Phụ thuộc bắt buộc bên ngoài là sự kết hợp của hai loại này, không đúng ở đây vì không có bên ngoài nào ràng buộc."
    },
    {
      id: "R67", domain: "process", area: "schedule", topic: "Cập nhật tiến độ và baseline",
      q: {
        en: "The change control board approved a scope change that adds three weeks of work. How should the schedule be handled?",
        vi: "Hội đồng kiểm soát thay đổi đã duyệt một thay đổi phạm vi làm thêm ba tuần công việc. Tiến độ nên được xử lý thế nào?"
      },
      opts: [
        { en: "Keep the original baseline unchanged and report the three weeks as poor schedule performance of the team.", vi: "Giữ nguyên baseline gốc và báo cáo ba tuần đó như hiệu suất tiến độ kém của nhóm." },
        { en: "Re-baseline every time a task finishes late so that the schedule variance always remains close to zero.", vi: "Lập lại baseline mỗi khi một việc trễ để chênh lệch tiến độ luôn gần bằng không." },
        { en: "Update the schedule baseline to include the approved change, record the update and inform stakeholders.", vi: "Cập nhật baseline tiến độ để gồm thay đổi đã duyệt, ghi lại việc cập nhật và thông báo cho bên liên quan." },
        { en: "Change only the forecast dates and leave the baseline untouched, since baselines are never updated.", vi: "Chỉ đổi các ngày dự báo và để nguyên baseline vì baseline không bao giờ được cập nhật." }
      ],
      a: 2,
      exp: "Đáp án đúng: baseline chỉ thay đổi qua kiểm soát thay đổi; khi thay đổi đã được duyệt, baseline được cập nhật có ghi nhận và thông báo để đo hiệu suất so với kế hoạch mới đúng. Giữ baseline cũ rồi đổ lỗi cho nhóm là bóp méo hiệu suất. Lập lại baseline mỗi lần trễ che giấu vấn đề. Nói baseline không bao giờ cập nhật là sai, baseline có thể đổi nhưng phải theo quy trình."
    },
    {
      id: "R68", domain: "process", area: "schedule", topic: "Độ dài sprint",
      q: {
        en: "A team works in four-week sprints. Requirements change weekly, stories take about two days each, and the product owner wants earlier feedback. What is the BEST adjustment?",
        vi: "Một nhóm làm việc theo sprint bốn tuần. Yêu cầu thay đổi hằng tuần, mỗi story mất khoảng hai ngày, và product owner muốn có phản hồi sớm hơn. Điều chỉnh tốt nhất là gì?"
      },
      opts: [
        { en: "Keep four-week sprints and allow the product owner to change the sprint scope whenever needed.", vi: "Giữ sprint bốn tuần và cho phép product owner đổi phạm vi sprint bất cứ khi nào cần." },
        { en: "Agree with the team to shorten sprints to one or two weeks, so feedback arrives sooner and rework falls.", vi: "Thống nhất với nhóm rút sprint còn một hoặc hai tuần để phản hồi đến sớm hơn và việc làm lại giảm." },
        { en: "Lengthen sprints to six weeks so that the team has more time to absorb the frequent requirement changes.", vi: "Kéo dài sprint lên sáu tuần để nhóm có thêm thời gian hấp thụ các thay đổi yêu cầu thường xuyên." },
        { en: "Drop the sprint review, because frequent feedback is the main cause of the instability in the sprints.", vi: "Bỏ buổi sprint review vì phản hồi thường xuyên là nguyên nhân chính gây bất ổn trong các sprint." }
      ],
      a: 1,
      exp: "Đáp án đúng: khi yêu cầu thay đổi nhanh và cần phản hồi sớm, sprint ngắn hơn (một đến hai tuần) rút ngắn vòng phản hồi và giới hạn lượng làm lại; nhóm cùng quyết định. Đổi phạm vi giữa sprint phá vỡ cam kết sprint. Sprint dài hơn làm vòng phản hồi chậm và tăng làm lại. Bỏ review là cắt phản hồi, trái nguyên tắc agile."
    },
    {
      id: "R69", domain: "process", area: "schedule", topic: "Ước tính tương đối bằng story point",
      q: {
        en: "A team new to story points argues over how many hours equal one point. What should the coach advise?",
        vi: "Một nhóm mới dùng story point tranh cãi một điểm bằng bao nhiêu giờ. Người huấn luyện nên khuyên gì?"
      },
      opts: [
        { en: "Choose a reference story and size every other story relative to it, rather than converting to hours.", vi: "Chọn một story tham chiếu và định cỡ mọi story khác so với nó, thay vì quy đổi ra giờ." },
        { en: "Define one point as one working day so that every story can be converted to a duration easily and consistently.", vi: "Định nghĩa một điểm là một ngày làm việc để mọi story dễ dàng quy đổi sang thời lượng một cách nhất quán." },
        { en: "Let each developer use a personal scale and ask the project manager to normalise the figures.", vi: "Để mỗi lập trình viên dùng thang riêng và nhờ quản lý dự án chuẩn hóa các con số." },
        { en: "Ask the project manager to supply the hours and divide them by eight to obtain the points.", vi: "Nhờ quản lý dự án cung cấp số giờ và chia cho tám để ra số điểm." }
      ],
      a: 0,
      exp: "Đáp án đúng: story point là ước tính tương đối so với một story tham chiếu, phản ánh độ lớn, độ phức tạp và bất định, không gắn trực tiếp với giờ. Định nghĩa một điểm bằng một ngày biến điểm thành ước tính tuyệt đối. Thang riêng cho mỗi người làm số liệu không so sánh được. Quản lý cung cấp giờ rồi chia tám đi ngược nguyên tắc nhóm tự ước tính."
    },
    {
      id: "R70", domain: "process", area: "schedule", topic: "Biểu đồ burnup",
      q: {
        en: "Stakeholders are confused because the release burndown chart stays flat after the product owner added stories. Which chart would show the situation more clearly?",
        vi: "Các bên liên quan bối rối vì biểu đồ burndown của bản phát hành đi ngang sau khi product owner thêm story. Biểu đồ nào cho thấy tình hình rõ hơn?"
      },
      opts: [
        { en: "A Gantt chart that shows each story as a bar against the calendar dates in the release.", vi: "Biểu đồ Gantt thể hiện mỗi story là một thanh theo ngày lịch trong bản phát hành." },
        { en: "A burnup chart that shows total scope and completed work as two separate lines over time.", vi: "Biểu đồ burnup thể hiện tổng phạm vi và công việc đã xong bằng hai đường riêng theo thời gian." },
        { en: "A control chart that plots each story's cycle time against upper and lower control limits.", vi: "Biểu đồ kiểm soát vẽ thời gian chu kỳ của từng story so với giới hạn kiểm soát trên và dưới." },
        { en: "A resource histogram that shows the hours each developer has spent in the release so far.", vi: "Biểu đồ nguồn lực thể hiện số giờ mỗi lập trình viên đã dùng trong bản phát hành cho đến nay." }
      ],
      a: 1,
      exp: "Đáp án đúng: burnup vẽ tổng phạm vi và phần đã hoàn thành thành hai đường riêng, nên khi phạm vi tăng đường tổng đi lên và vẫn thấy rõ tiến độ thật, còn burndown đi ngang gây hiểu lầm. Gantt thể hiện lịch chứ không làm rõ thay đổi phạm vi so với tiến độ. Biểu đồ kiểm soát đo biến thiên thời gian chu kỳ. Histogram nguồn lực đo giờ công, không đo tiến độ so với phạm vi."
    },
    {
      id: "R71", domain: "process", area: "schedule", topic: "Lead time và cycle time",
      q: {
        en: "A Kanban item was requested on the 1st, work started on the 4th, and it was delivered on the 10th (calendar days). What are its lead time and cycle time?",
        vi: "Một mục Kanban được yêu cầu vào ngày 1, bắt đầu làm vào ngày 4 và giao vào ngày 10 (tính theo ngày lịch). Lead time và cycle time của nó là bao nhiêu?"
      },
      opts: [
        { en: "Lead time is 9 days and cycle time is 6 days.", vi: "Lead time là 9 ngày và cycle time là 6 ngày." },
        { en: "Lead time is 6 days and cycle time is 9 days.", vi: "Lead time là 6 ngày và cycle time là 9 ngày." },
        { en: "Lead time is 9 days and cycle time is 3 days.", vi: "Lead time là 9 ngày và cycle time là 3 ngày." },
        { en: "Lead time is 3 days and cycle time is 6 days.", vi: "Lead time là 3 ngày và cycle time là 6 ngày." }
      ],
      a: 0,
      exp: "Đáp án đúng: lead time tính từ lúc yêu cầu được đưa ra đến khi giao: 10 trừ 1 bằng 9 ngày; cycle time tính từ lúc bắt đầu làm đến khi giao: 10 trừ 4 bằng 6 ngày. Đáp án đảo hai chỉ số là nhầm định nghĩa. Đáp án 9 và 3 tính nhầm cycle time bằng khoảng chờ. Đáp án 3 và 6 dùng khoảng chờ làm lead time, sai cả điểm đầu và điểm cuối."
    },
    {
      id: "R72", domain: "process", area: "schedule", topic: "Mô phỏng Monte Carlo cho tiến độ",
      q: {
        en: "The sponsor asks for the probability of finishing by 15 December, given uncertain durations on several parallel paths. Which technique answers this BEST?",
        vi: "Nhà tài trợ hỏi xác suất hoàn thành trước ngày 15 tháng 12, khi thời lượng bất định trên nhiều đường song song. Kỹ thuật nào trả lời tốt nhất?"
      },
      opts: [
        { en: "Critical path method using one most-likely duration for each activity on the longest path.", vi: "Phương pháp đường găng dùng một thời lượng khả dĩ nhất cho mỗi hoạt động trên đường dài nhất." },
        { en: "PERT applied to the critical path only, giving a single expected finish date for the project.", vi: "PERT chỉ áp dụng cho đường găng, cho ra một ngày kết thúc kỳ vọng duy nhất cho dự án." },
        { en: "Fast tracking the parallel paths until the finish date moves earlier than 15 December.", vi: "Chạy song song (fast tracking) các đường cho đến khi ngày kết thúc sớm hơn 15 tháng 12." },
        { en: "Monte Carlo simulation, running the schedule model many times to show finish-date probabilities.", vi: "Mô phỏng Monte Carlo, chạy mô hình tiến độ nhiều lần để cho thấy xác suất của các ngày kết thúc." }
      ],
      a: 3,
      exp: "Đáp án đúng: Monte Carlo chạy mô hình tiến độ nhiều lần với thời lượng ngẫu nhiên, cho phân bố xác suất của ngày kết thúc, kể cả tác động của nhiều đường song song. CPM với một thời lượng cho ra một ngày duy nhất, không có xác suất. PERT chỉ trên đường găng bỏ qua các đường gần găng và cũng cho một ngày kỳ vọng. Fast tracking là kỹ thuật nén tiến độ, không phải công cụ tính xác suất."
    },
    {
      id: "R73", domain: "process", area: "schedule", topic: "Phân tích kịch bản what-if",
      q: {
        en: "A project manager wants to learn how a three-week supplier delay would affect the project finish date before it happens. Which technique should be used?",
        vi: "Một quản lý dự án muốn biết việc nhà cung cấp trễ ba tuần sẽ ảnh hưởng ngày kết thúc dự án ra sao trước khi nó xảy ra. Nên dùng kỹ thuật nào?"
      },
      opts: [
        { en: "Resource leveling, which adjusts start and finish dates to resolve shortages of resources.", vi: "Cân bằng nguồn lực (resource leveling), điều chỉnh ngày bắt đầu và kết thúc để giải quyết thiếu hụt nguồn lực." },
        { en: "Schedule crashing, which adds resources to critical activities to shorten the duration.", vi: "Nén tiến độ (crashing), thêm nguồn lực vào hoạt động găng để rút ngắn thời lượng." },
        { en: "What-if scenario analysis, which tests the effect of the delay on the schedule model.", vi: "Phân tích kịch bản what-if, kiểm tra tác động của sự chậm trễ lên mô hình tiến độ." },
        { en: "Variance analysis, which compares planned against actual dates after the work has started.", vi: "Phân tích chênh lệch, so sánh ngày kế hoạch với ngày thực tế sau khi công việc đã bắt đầu." }
      ],
      a: 2,
      exp: "Đáp án đúng: phân tích what-if đưa kịch bản giả định (nhà cung cấp trễ ba tuần) vào mô hình tiến độ để xem tác động lên ngày kết thúc và chuẩn bị đối phó trước. Cân bằng nguồn lực xử lý thiếu nguồn lực, không đánh giá kịch bản. Crashing là biện pháp rút ngắn tiến độ sau khi biết nhu cầu. Phân tích chênh lệch nhìn lại số liệu thực tế đã xảy ra, không dự đoán tương lai."
    },
    {
      id: "R74", domain: "process", area: "schedule", topic: "Chọn dạng trình bày tiến độ",
      q: {
        en: "A team lead wants to understand which delay would push out the project finish date, by seeing the logical relationships among activities. Which presentation helps MOST?",
        vi: "Một trưởng nhóm muốn hiểu sự chậm trễ nào sẽ đẩy lùi ngày kết thúc dự án, bằng cách xem các quan hệ logic giữa hoạt động. Dạng trình bày nào giúp nhiều nhất?"
      },
      opts: [
        { en: "A milestone chart that shows only the key events and their planned dates for the sponsor.", vi: "Biểu đồ cột mốc chỉ cho thấy các sự kiện chính và ngày kế hoạch của chúng dành cho nhà tài trợ." },
        { en: "A resource histogram that shows the number of people needed in each week of the project.", vi: "Biểu đồ nguồn lực cho thấy số người cần trong mỗi tuần của dự án." },
        { en: "A control chart that shows the variation in activity durations over time against preset control limits.", vi: "Biểu đồ kiểm soát cho thấy biến thiên thời lượng hoạt động theo thời gian so với giới hạn kiểm soát đặt trước." },
        { en: "A project schedule network diagram that shows the logical relationships among all the activities.", vi: "Sơ đồ mạng tiến độ dự án cho thấy các quan hệ logic giữa mọi hoạt động." }
      ],
      a: 3,
      exp: "Đáp án đúng: sơ đồ mạng tiến độ thể hiện trình tự và quan hệ phụ thuộc, từ đó xác định đường găng và việc nào trễ sẽ làm trễ dự án. Biểu đồ cột mốc chỉ có các sự kiện chính, không có logic. Biểu đồ nguồn lực cho thấy nhu cầu người theo thời gian. Biểu đồ kiểm soát theo dõi biến thiên của một quá trình, không thể hiện quan hệ giữa hoạt động."
    },
    {
      id: "R75", domain: "process", area: "schedule", topic: "Hoạch định năng lực sprint",
      q: {
        en: "A sprint lasts 10 working days with 5 developers. One developer is on leave for 2 days and the whole team has a 1-day company holiday. What is the team's capacity in person-days?",
        vi: "Một sprint dài 10 ngày làm việc với 5 lập trình viên. Một người nghỉ phép 2 ngày và cả nhóm nghỉ lễ công ty 1 ngày. Năng lực của nhóm là bao nhiêu ngày-người?"
      },
      opts: [
        { en: "50 person-days, because planned leave and holidays do not reduce the team's capacity.", vi: "50 ngày-người, vì nghỉ phép và nghỉ lễ đã định trước không làm giảm năng lực của nhóm." },
        { en: "43 person-days, after removing the individual leave and the team holiday from the total.", vi: "43 ngày-người, sau khi trừ ngày nghỉ phép cá nhân và ngày nghỉ lễ của nhóm khỏi tổng." },
        { en: "48 person-days, after removing only the leave of the one developer from the total.", vi: "48 ngày-người, sau khi chỉ trừ ngày nghỉ phép của một lập trình viên khỏi tổng." },
        { en: "45 person-days, after removing only the company holiday for all five developers.", vi: "45 ngày-người, sau khi chỉ trừ ngày nghỉ lễ công ty của cả năm lập trình viên." }
      ],
      a: 1,
      exp: "Đáp án đúng: tổng 5 người nhân 10 ngày là 50 ngày-người; trừ 2 ngày nghỉ phép của một người còn 48; trừ ngày nghỉ lễ 1 ngày nhân 5 người là 5 ngày còn 43 ngày-người. Đáp án 50 bỏ qua mọi ngày vắng. Đáp án 48 quên ngày nghỉ lễ. Đáp án 45 quên ngày nghỉ phép. Năng lực thực của nhóm phải trừ cả hai."
    },
    {
      id: "R76", domain: "process", area: "schedule", topic: "Ràng buộc ngày trong tiến độ",
      q: {
        en: "A schedule has hundreds of fixed finish-date constraints. The tool shows negative float and hides the real logic. What should the project manager do?",
        vi: "Một tiến độ có hàng trăm ràng buộc ngày kết thúc cố định. Công cụ hiển thị float âm và che mất logic thật. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Add leads to each task with negative float so that the tool shows the dates recovering.", vi: "Thêm lead vào mỗi việc có float âm để công cụ cho thấy các ngày được cải thiện." },
        { en: "Convert the tasks with negative float into milestones so that the tool ignores their float and stops warning.", vi: "Chuyển các việc có float âm thành cột mốc để công cụ bỏ qua float của chúng và ngừng cảnh báo." },
        { en: "Remove unnecessary constraints and rely on dependencies, keeping only dates fixed by contract or law.", vi: "Gỡ các ràng buộc không cần thiết và dựa vào quan hệ phụ thuộc, chỉ giữ ngày cố định theo hợp đồng hoặc luật." },
        { en: "Ask the team to shorten durations until all the float in the schedule returns to zero.", vi: "Yêu cầu nhóm rút ngắn thời lượng cho đến khi toàn bộ float trong tiến độ trở về không." }
      ],
      a: 2,
      exp: "Đáp án đúng: ràng buộc ngày cố định nên dùng tiết kiệm vì nó ghi đè logic phụ thuộc và gây float âm; chỉ giữ ràng buộc thật từ hợp đồng hoặc luật, còn lại để logic quyết định. Thêm lead che dấu vấn đề mà không sửa nguyên nhân. Biến việc thành cột mốc là thao túng mô hình. Ép nhóm rút thời lượng cho float về không bỏ qua cơ sở của ước tính."
    },
    {
      id: "P45", domain: "process", area: "cost", topic: "Ước tính nâng khống (padding)",
      q: {
        en: "During estimation, several team members inflate their story point estimates 'just to be safe', and the budget forecast depends on these figures. The budget is tight. What should you do FIRST?",
        vi: "Trong lúc ước tính, một số thành viên nâng khống story point 'cho chắc ăn', trong khi dự báo ngân sách phụ thuộc vào các con số này. Ngân sách đang eo hẹp. Việc đầu tiên anh/chị nên làm là gì?"
      },
      opts: [
        { en: "Discuss the estimates with the team to surface the uncertainty, then handle it through transparent reserves.", vi: "Thảo luận các ước tính với nhóm để làm lộ ra yếu tố bất định, rồi xử lý bằng dự phòng minh bạch." },
        { en: "Reduce every estimate by ten percent across the board so that the forecast fits within the approved budget.", vi: "Giảm mọi ước tính đi mười phần trăm để dự báo nằm gọn trong ngân sách đã duyệt." },
        { en: "Accept the estimates as given because the team knows the work best and the buffers protect the sprint.", vi: "Chấp nhận ước tính như đã đưa vì nhóm hiểu công việc nhất và phần đệm bảo vệ sprint." },
        { en: "Report the inflated estimates to the functional managers and ask them to address the individuals concerned.", vi: "Báo các ước tính bị nâng khống cho quản lý chức năng và đề nghị họ xử lý các cá nhân liên quan." }
      ],
      a: 0,
      exp: "Đáp án đúng: trao đổi cởi mở để hiểu yếu tố bất định đằng sau từng ước tính, rồi quản lý nó một cách minh bạch bằng dự phòng (reserve) thay vì để mỗi người tự giấu phần đệm. Cắt đều mười phần trăm là tùy tiện, không dựa trên phân tích và làm mất niềm tin của nhóm. Chấp nhận nguyên trạng làm các khoản đệm bị chồng lên nhau và ẩn khỏi tầm nhìn quản lý. Báo cho quản lý chức năng để kỷ luật là leo thang quá sớm, trong khi vấn đề có thể giải quyết ngay trong nhóm."
    },
    {
      id: "P46", domain: "process", area: "cost", topic: "Cắt giảm ngân sách giữa chừng",
      q: {
        en: "Midway through a predictive project, the sponsor announces a 15 percent cut to the remaining budget and expects the same scope and dates. The team is anxious and rumours are spreading. What should you do FIRST?",
        vi: "Giữa chừng một dự án predictive, nhà tài trợ thông báo cắt 15 phần trăm ngân sách còn lại nhưng vẫn kỳ vọng giữ nguyên phạm vi và tiến độ. Nhóm lo lắng và tin đồn lan rộng. Việc đầu tiên nên làm là gì?"
      },
      opts: [
        { en: "Tell the team to absorb the cut by working extra hours so that scope and dates stay unchanged.", vi: "Yêu cầu nhóm tự gánh khoản cắt giảm bằng cách làm thêm giờ để phạm vi và tiến độ không đổi." },
        { en: "Agree to the cut at once to show cooperation, then ask the team to find the savings on their own.", vi: "Đồng ý ngay việc cắt giảm để thể hiện sự hợp tác, rồi giao nhóm tự tìm khoản tiết kiệm." },
        { en: "Analyse the impact on scope, schedule and quality, give the sponsor options, and inform the team.", vi: "Phân tích tác động lên phạm vi, tiến độ và chất lượng, đưa phương án cho nhà tài trợ và thông báo cho nhóm." },
        { en: "Refuse the reduction in writing and cite the approved baseline as the reason the budget cannot be changed.", vi: "Từ chối việc cắt giảm bằng văn bản và viện dẫn đường cơ sở đã duyệt làm lý do ngân sách không thể thay đổi." }
      ],
      a: 2,
      exp: "Đáp án đúng: PM phân tích tác động của khoản cắt lên phạm vi, tiến độ, chất lượng, rồi đưa các phương án và đánh đổi (trade-off) cho nhà tài trợ, đồng thời minh bạch với nhóm để dập tin đồn. Bắt nhóm làm thêm giờ là chuyển gánh nặng sang con người và không bền vững. Đồng ý ngay rồi đẩy việc cho nhóm là hành động khi chưa phân tích. Từ chối bằng văn bản là cứng nhắc, không hợp tác với nhà tài trợ; đường cơ sở có thể thay đổi qua kiểm soát thay đổi tích hợp."
    },
    {
      id: "P47", domain: "process", area: "cost", topic: "Ghi nhận giờ công thực tế",
      q: {
        en: "On a hybrid project, several team members skip their timesheets and call the task bureaucracy. As a result, actual costs are unreliable and forecasts are being questioned. What should you do?",
        vi: "Trong một dự án hybrid, một số thành viên bỏ qua bảng chấm công và coi đó là thủ tục rườm rà. Kết quả là chi phí thực tế thiếu tin cậy và các dự báo bị đặt nghi vấn. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Have the project coordinator fill in the timesheets using the original estimates so reports remain complete.", vi: "Giao điều phối viên dự án điền bảng chấm công bằng số ước tính ban đầu để báo cáo luôn đầy đủ." },
        { en: "Explain how accurate actuals feed forecasts and decisions, simplify the tool, and agree on a weekly routine.", vi: "Giải thích vì sao số liệu thực tế chính xác phục vụ dự báo và quyết định, đơn giản hóa công cụ và thống nhất nếp làm hằng tuần." },
        { en: "Escalate the habit to the sponsor and request that the team members be formally warned about missing entries.", vi: "Báo thói quen này lên nhà tài trợ và đề nghị cảnh cáo chính thức các thành viên thiếu số liệu." },
        { en: "Stop cost reporting until the team volunteers to record their time, to avoid hurting morale with extra controls.", vi: "Tạm dừng báo cáo chi phí cho đến khi nhóm tự nguyện ghi giờ, để khỏi làm giảm tinh thần vì kiểm soát thêm." }
      ],
      a: 1,
      exp: "Đáp án đúng: khi người ta kháng cự một quy trình, PM cần giải thích giá trị (số liệu thực tế là đầu vào của dự báo và ra quyết định), giảm ma sát của công cụ và cùng thống nhất cách làm. Điền số ước tính thay số thực làm sai dữ liệu chi phí thực tế (AC). Leo thang lên nhà tài trợ và cảnh cáo là phản ứng quá sớm, phá vỡ sự tin cậy. Dừng báo cáo chi phí khiến dự án mất khả năng kiểm soát chi phí."
    },
    {
      id: "P48", domain: "process", area: "cost", topic: "Đề xuất mua công cụ ngoài ngân sách",
      q: {
        en: "In an agile project, the developers press you to buy a costly testing tool that they say will speed up delivery. It is not in the budget and the product owner has not been consulted. What should you do?",
        vi: "Trong dự án agile, các lập trình viên thúc giục anh/chị mua một công cụ kiểm thử đắt tiền mà họ cho là sẽ đẩy nhanh việc giao hàng. Khoản này không có trong ngân sách và product owner chưa được hỏi ý kiến. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Buy the tool from the management reserve now, since the team knows best what it needs to deliver.", vi: "Mua công cụ ngay từ dự phòng quản lý vì nhóm biết rõ nhất mình cần gì để giao hàng." },
        { en: "Decline the request because the budget is fixed, and ask the team to keep using the tools they already have.", vi: "Từ chối vì ngân sách đã cố định và yêu cầu nhóm tiếp tục dùng công cụ nhóm đang có." },
        { en: "Let the team buy it under a small informal expense limit so that no formal approval is needed.", vi: "Cho nhóm mua theo hạn mức chi nhỏ không chính thức để khỏi cần phê duyệt." },
        { en: "Ask for a cost-benefit case, review it with the product owner, and raise a change request if justified.", vi: "Yêu cầu lập luận chi phí-lợi ích, cùng product owner xem xét và nêu yêu cầu thay đổi nếu hợp lý." }
      ],
      a: 3,
      exp: "Đáp án đúng: đánh giá bằng phân tích chi phí-lợi ích với product owner, và nếu hợp lý thì đi qua kiểm soát thay đổi để cấp vốn. Dùng dự phòng quản lý cần có quyết định phê duyệt, không phải tự ý chi. Từ chối ngay mà không xem xét giá trị bỏ lỡ cơ hội cải thiện năng suất. Lách bằng hạn mức chi nhỏ là né quy trình tài chính và kiểm soát thay đổi."
    },
    {
      id: "P49", domain: "people", area: "cost", topic: "Truyền đạt tình hình chi phí cho nhà tài trợ",
      q: {
        en: "The sponsor, who has no finance background, looks lost when you present burn-up charts and velocity figures, and asks one plain question: will the product be delivered within budget? What is the BEST response?",
        vi: "Nhà tài trợ không có nền tảng tài chính tỏ ra bối rối khi anh/chị trình bày biểu đồ burn-up và số velocity, và hỏi một câu đơn giản: sản phẩm có giao trong ngân sách không? Cách phản hồi tốt nhất là gì?"
      },
      opts: [
        { en: "Send the full set of charts again with a longer glossary appended so the sponsor can study the metrics later.", vi: "Gửi lại toàn bộ biểu đồ kèm bảng thuật ngữ dài hơn để nhà tài trợ tự nghiên cứu các chỉ số sau." },
        { en: "Reply that the charts speak for themselves and that velocity is the accepted standard for reporting progress.", vi: "Trả lời rằng biểu đồ tự nói lên tất cả và velocity là chuẩn được chấp nhận để báo cáo tiến độ." },
        { en: "Summarise in plain language the cost forecast to complete, the main drivers, and any decisions you need.", vi: "Tóm tắt bằng ngôn ngữ dễ hiểu dự báo chi phí hoàn thành, các yếu tố chính và những quyết định cần nhà tài trợ đưa ra." },
        { en: "Replace the charts with an upbeat narrative that avoids numbers until the sponsor asks for detail once more.", vi: "Thay biểu đồ bằng lời kể lạc quan, tránh số liệu cho đến khi nhà tài trợ hỏi chi tiết lần nữa." }
      ],
      a: 2,
      exp: "Đáp án đúng: giao tiếp phải phù hợp người nhận (tailored communication): trả lời thẳng câu hỏi bằng ngôn ngữ đơn giản, nêu dự báo, nguyên nhân chính và quyết định cần thiết. Gửi lại cùng tài liệu kèm thuật ngữ vẫn không giải quyết nhu cầu của người nghe. Nói biểu đồ tự giải thích là đổ trách nhiệm hiểu thông tin lên người nhận. Thay bằng lời kể lạc quan không số liệu làm giảm minh bạch và có thể che giấu vấn đề."
    },
    {
      id: "R77", domain: "process", area: "cost", topic: "Ước tính tương tự",
      q: {
        en: "Early in initiation, with only a high-level concept available, the sponsor wants a rough cost figure by tomorrow. Which technique is MOST appropriate?",
        vi: "Ở giai đoạn đầu khởi động, khi mới chỉ có ý tưởng ở mức tổng quát, nhà tài trợ cần một con số chi phí sơ bộ vào ngày mai. Kỹ thuật nào phù hợp nhất?"
      },
      opts: [
        { en: "Bottom-up estimating of every work package, using detailed input from the people who will do the work", vi: "Ước tính từ dưới lên cho từng gói công việc, dựa trên đóng góp chi tiết của những người sẽ thực hiện" },
        { en: "Three-point estimating of each activity, using optimistic, most likely and pessimistic values from the team", vi: "Ước tính ba điểm cho từng hoạt động, dùng giá trị lạc quan, khả dĩ nhất và bi quan từ nhóm" },
        { en: "Reserve analysis of the identified risks to calculate a contingency figure for the future baseline", vi: "Phân tích dự phòng các rủi ro đã nhận diện để tính mức dự phòng cho đường cơ sở sau này" },
        { en: "Analogous estimating, using the actual cost of a similar past project and adjusting for known differences", vi: "Ước tính tương tự, dùng chi phí thực tế của dự án tương tự trong quá khứ rồi điều chỉnh theo khác biệt đã biết" }
      ],
      a: 3,
      exp: "Đáp án đúng: ước tính tương tự (analogous) dựa trên dự án trước, nhanh và rẻ, phù hợp khi thông tin còn ít, dù độ chính xác thấp. Ước tính từ dưới lên cần WBS chi tiết nên mất nhiều thời gian và chưa khả thi ở giai đoạn này. Ước tính ba điểm cần hiểu từng hoạt động, mà các hoạt động chưa được xác định. Phân tích dự phòng cần danh sách rủi ro và ước tính cơ sở, nên không tạo ra con số chi phí sơ bộ."
    },
    {
      id: "R78", domain: "process", area: "cost", topic: "Ước tính theo tham số",
      q: {
        en: "A parametric model shows that installing data cabling costs 18 dollars per metre. The building needs 2,500 metres, and a fixed one-off setup fee of 3,000 dollars applies. What is the estimated cost?",
        vi: "Một mô hình tham số cho thấy lắp cáp dữ liệu tốn 18 đô la mỗi mét. Tòa nhà cần 2.500 mét và có phí thiết lập cố định một lần là 3.000 đô la. Chi phí ước tính là bao nhiêu?"
      },
      opts: [
        { en: "48,000 dollars, found by multiplying rate by quantity and then adding the fixed setup fee", vi: "48.000 đô la, tính bằng đơn giá nhân số lượng rồi cộng phí thiết lập cố định" },
        { en: "45,000 dollars, found by multiplying rate by quantity and ignoring the fixed setup fee", vi: "45.000 đô la, tính bằng đơn giá nhân số lượng và bỏ qua phí thiết lập cố định" },
        { en: "54,000 dollars, found by multiplying the fixed setup fee by the unit rate of the work", vi: "54.000 đô la, tính bằng phí thiết lập cố định nhân với đơn giá của công việc" },
        { en: "42,000 dollars, found by multiplying rate by quantity and then subtracting the setup fee", vi: "42.000 đô la, tính bằng đơn giá nhân số lượng rồi trừ phí thiết lập" }
      ],
      a: 0,
      exp: "Đáp án đúng: ước tính theo tham số (parametric) nhân đơn giá với số lượng, rồi cộng khoản cố định: 18 x 2.500 = 45.000, cộng 3.000 bằng 48.000 đô la. 45.000 đô la quên phí thiết lập cố định. 54.000 đô la là lấy phí cố định nhân đơn giá (3.000 x 18) nên sai ý nghĩa của các tham số. 42.000 đô la trừ thay vì cộng phí thiết lập, ngược với bản chất chi phí phát sinh thêm."
    },
    {
      id: "R79", domain: "process", area: "cost", topic: "Ước tính từ dưới lên",
      q: {
        en: "A fixed-price bid requires the highest practical accuracy for the cost estimate. A complete WBS exists and the work package owners can give detailed input. Which approach gives the BEST accuracy?",
        vi: "Một hồ sơ thầu giá cố định đòi hỏi ước tính chi phí chính xác nhất có thể. WBS đã đầy đủ và người phụ trách các gói công việc có thể cung cấp thông tin chi tiết. Cách nào cho độ chính xác tốt nhất?"
      },
      opts: [
        { en: "Analogous estimating from the most similar past project, adjusted by the estimators for differences in size", vi: "Ước tính tương tự từ dự án trước giống nhất, người ước tính điều chỉnh theo khác biệt về quy mô" },
        { en: "Bottom-up estimating of each work package, then aggregating those costs up through the WBS levels", vi: "Ước tính từ dưới lên cho từng gói công việc rồi tổng hợp chi phí lên qua các cấp của WBS" },
        { en: "Parametric estimating, using an industry cost per unit multiplied by the overall size of the deliverable", vi: "Ước tính theo tham số, dùng đơn giá chuẩn ngành nhân với quy mô tổng thể của sản phẩm bàn giao" },
        { en: "Top-down allocation of the sponsor's target price across the main deliverables in equal proportion", vi: "Phân bổ từ trên xuống mức giá mục tiêu của nhà tài trợ cho các sản phẩm chính theo tỷ lệ bằng nhau" }
      ],
      a: 1,
      exp: "Đáp án đúng: ước tính từ dưới lên (bottom-up) cho từng gói công việc rồi cộng dồn thường chính xác nhất khi WBS đầy đủ, dù tốn công. Ước tính tương tự nhanh nhưng độ chính xác thấp hơn. Ước tính theo tham số phụ thuộc vào đơn giá chung của ngành và mức độ phù hợp của mô hình. Phân bổ giá mục tiêu theo tỷ lệ bằng nhau không phải là ước tính, mà chỉ là chia con số định sẵn."
    },
    {
      id: "R80", domain: "process", area: "cost", topic: "Đối chiếu hạn mức vốn",
      q: {
        en: "The cost baseline shows 400,000 dollars of planned spending in the third quarter, but the customer will release only 300,000 dollars in that quarter. What should the project manager do?",
        vi: "Đường cơ sở chi phí cho thấy chi tiêu kế hoạch quý ba là 400.000 đô la, nhưng khách hàng chỉ giải ngân 300.000 đô la trong quý đó. PM nên làm gì?"
      },
      opts: [
        { en: "Reschedule some work so that planned spending in each period stays within the available funding limit", vi: "Sắp xếp lại một số công việc để chi tiêu kế hoạch mỗi kỳ nằm trong hạn mức vốn có sẵn" },
        { en: "Spend the planned amount anyway and request the missing funds afterwards through a retroactive change request", vi: "Vẫn chi đúng kế hoạch và xin phần vốn thiếu sau đó bằng một yêu cầu thay đổi hồi tố" },
        { en: "Shrink the baseline by deleting the lowest-priority work packages without consulting the affected stakeholders", vi: "Thu nhỏ đường cơ sở bằng cách xóa các gói công việc ưu tiên thấp nhất mà không hỏi bên liên quan bị ảnh hưởng" },
        { en: "Raise the contingency reserve for that quarter so that the funding gap is formally covered by the project", vi: "Tăng dự phòng rủi ro cho quý đó để khoản thiếu vốn được dự án bù đắp một cách chính thức" }
      ],
      a: 0,
      exp: "Đáp án đúng: đối chiếu hạn mức vốn (funding limit reconciliation) là điều chỉnh lịch công việc để chi tiêu theo kỳ không vượt vốn có sẵn. Cứ chi rồi xin vốn hồi tố là vi phạm kiểm soát tài chính và thay đổi. Xóa gói công việc không tham vấn bên liên quan làm giảm phạm vi trái quy trình. Dự phòng rủi ro dùng cho rủi ro, không dùng để lấp khoảng trống vốn do lịch giải ngân."
    },
    {
      id: "R81", domain: "process", area: "cost", topic: "Chi phí chìm (sunk cost)",
      q: {
        en: "A product team has spent 2 million dollars over twelve sprints. Forecasts show that finishing needs 1.5 million dollars more and will yield benefits worth 1 million dollars. A colleague says the team must finish or the 2 million is wasted. What is the sound basis for your recommendation?",
        vi: "Nhóm sản phẩm đã chi 2 triệu đô la qua mười hai sprint. Dự báo cho thấy hoàn thành cần thêm 1,5 triệu đô la và đem lại lợi ích trị giá 1 triệu đô la. Một đồng nghiệp nói phải làm xong, nếu không 2 triệu đã mất trắng. Cơ sở hợp lý cho khuyến nghị của anh/chị là gì?"
      },
      opts: [
        { en: "Continue, because stopping would waste the money already spent and damage the team's reputation", vi: "Tiếp tục, vì dừng lại sẽ lãng phí số tiền đã chi và làm tổn hại uy tín của nhóm" },
        { en: "Ignore the sunk cost and judge continuation on the remaining cost against the remaining benefits", vi: "Bỏ qua chi phí chìm và đánh giá việc tiếp tục dựa trên chi phí còn lại so với lợi ích còn lại" },
        { en: "Continue at a slower pace, so that the remaining spend is spread over a longer period of time", vi: "Tiếp tục với tốc độ chậm hơn, để phần chi còn lại được dàn trải trong thời gian dài hơn" },
        { en: "Add the sunk cost to the remaining cost and compare the combined total with the expected benefits", vi: "Cộng chi phí chìm vào chi phí còn lại rồi so tổng với lợi ích kỳ vọng" }
      ],
      a: 1,
      exp: "Đáp án đúng: chi phí chìm (sunk cost) đã chi và không thu hồi được, nên không được ảnh hưởng quyết định; chỉ so chi phí còn lại với lợi ích còn lại (ở đây 1,5 triệu so với 1 triệu), rồi trình khuyến nghị cho nhà tài trợ hoặc hội đồng quản trị. Tiếp tục vì tiếc tiền đã chi là lỗi tâm lý kinh điển. Làm chậm chỉ kéo dài thời gian mà không đổi tỷ lệ chi phí - lợi ích. Cộng chi phí chìm vào so sánh cũng đưa phần không thể thay đổi vào quyết định."
    },
    {
      id: "R82", domain: "process", area: "cost", topic: "Chi phí vòng đời",
      q: {
        en: "Two vendors offer a system. Vendor A is cheaper to buy; Vendor B costs more up front but has much lower maintenance and disposal costs. Which approach to comparing them is MOST appropriate?",
        vi: "Hai nhà cung cấp chào một hệ thống. Nhà A mua rẻ hơn; nhà B đắt hơn ban đầu nhưng chi phí bảo trì và thanh lý thấp hơn nhiều. Cách so sánh nào phù hợp nhất?"
      },
      opts: [
        { en: "Select Vendor A because the project budget only has to cover its initial acquisition and development costs", vi: "Chọn nhà A vì ngân sách dự án chỉ cần bao phủ chi phí mua ban đầu và phát triển của nhà đó" },
        { en: "Select the vendor with the shorter delivery schedule because time is the main driver of cost", vi: "Chọn nhà có lịch giao hàng ngắn hơn vì thời gian là yếu tố chi phối chi phí chính" },
        { en: "Compare the total cost over the product life cycle, including operations, maintenance and disposal", vi: "So sánh tổng chi phí trong suốt vòng đời sản phẩm, gồm vận hành, bảo trì và thanh lý" },
        { en: "Select Vendor B only if its price is within ten percent of the cheaper vendor's price", vi: "Chỉ chọn nhà B nếu giá của họ nằm trong mười phần trăm so với giá nhà rẻ hơn" }
      ],
      a: 2,
      exp: "Đáp án đúng: chi phí vòng đời (life cycle costing) xét toàn bộ chi phí sở hữu, gồm vận hành, bảo trì và thanh lý, nên cho thấy phương án thực sự rẻ hơn. Chỉ nhìn chi phí mua và phát triển có thể bỏ sót phần lớn tổng chi phí. Chọn theo lịch giao hàng bỏ qua yếu tố chi phí đang được so sánh. Ngưỡng cứng mười phần trăm là quy tắc tùy tiện, không dựa trên phân tích tổng chi phí."
    },
    {
      id: "R83", domain: "process", area: "cost", topic: "Đường cơ sở chi phí (S-curve)",
      q: {
        en: "You need an approved baseline against which to measure cost performance over time. Which artefact is created by aggregating the estimated costs of work packages and phasing them across the schedule?",
        vi: "Anh/chị cần một đường cơ sở đã duyệt để đo hiệu suất chi phí theo thời gian. Sản phẩm nào được tạo ra bằng cách tổng hợp chi phí ước tính của các gói công việc và phân bổ theo lịch?"
      },
      opts: [
        { en: "The activity cost estimates, which list each activity's expected cost without any phasing by period", vi: "Ước tính chi phí hoạt động, liệt kê chi phí dự kiến từng hoạt động mà không phân bổ theo kỳ" },
        { en: "The basis of estimates, which documents the assumptions and constraints behind every estimate figure", vi: "Cơ sở ước tính, ghi lại các giả định và ràng buộc đằng sau mỗi con số ước tính" },
        { en: "The risk register, which lists the expected cost of each identified threat and opportunity in order", vi: "Sổ đăng ký rủi ro, liệt kê chi phí kỳ vọng của từng mối đe dọa và cơ hội đã nhận diện theo thứ tự" },
        { en: "The cost baseline, the approved time-phased budget often shown as an S-curve of cumulative cost", vi: "Đường cơ sở chi phí, ngân sách đã duyệt phân bổ theo thời gian, thường biểu diễn bằng đường cong S chi phí lũy kế" }
      ],
      a: 3,
      exp: "Đáp án đúng: đường cơ sở chi phí (cost baseline) là ngân sách phân bổ theo thời gian đã được duyệt, thường vẽ thành đường cong S, dùng để đo hiệu suất chi phí. Ước tính chi phí hoạt động là đầu vào chưa được tổng hợp hay phân bổ theo kỳ. Cơ sở ước tính (basis of estimates) chỉ tài liệu hóa giả định và ràng buộc. Sổ đăng ký rủi ro ghi rủi ro, không phải ngân sách theo thời gian."
    },
    {
      id: "R84", domain: "process", area: "cost", topic: "Ngưỡng kiểm soát chi phí",
      q: {
        en: "A cost variance of 8 percent appears in this month's report. The team asks whether it requires formal action. Where should the project manager look first to decide?",
        vi: "Báo cáo tháng này xuất hiện chênh lệch chi phí 8 phần trăm. Nhóm hỏi liệu có cần hành động chính thức không. PM nên xem ở đâu trước tiên để quyết định?"
      },
      opts: [
        { en: "The risk register, to see whether the variance was already listed as an accepted risk", vi: "Sổ đăng ký rủi ro, để xem chênh lệch đó đã được liệt kê là rủi ro chấp nhận chưa" },
        { en: "The cost baseline, to see which work packages hold the largest portion of the budget", vi: "Đường cơ sở chi phí, để xem gói công việc nào chiếm phần ngân sách lớn nhất" },
        { en: "The cost management plan, to check the control thresholds that define the allowed variance", vi: "Kế hoạch quản lý chi phí, để kiểm tra các ngưỡng kiểm soát quy định mức chênh lệch cho phép" },
        { en: "The stakeholder register, to find out who would be most upset by an overrun of that size", vi: "Sổ đăng ký bên liên quan, để biết ai sẽ khó chịu nhất trước mức vượt chi như vậy" }
      ],
      a: 2,
      exp: "Đáp án đúng: kế hoạch quản lý chi phí (cost management plan) quy định ngưỡng kiểm soát (control thresholds) nên cho biết mức chênh lệch nào cần hành động. Sổ rủi ro không quyết định ngưỡng hành động của chênh lệch đang xảy ra. Đường cơ sở chi phí cho biết ngân sách theo gói công việc, không nói chênh lệch nào là chấp nhận được. Sổ bên liên quan giúp giao tiếp, nhưng không xác định quy tắc cần hành động chính thức."
    },
    {
      id: "R85", domain: "process", area: "cost", topic: "Dự báo chi phí agile theo sprint",
      q: {
        en: "A stable agile team costs 40,000 dollars per two-week sprint. The remaining backlog holds 270 story points and the team's average velocity is 30 points per sprint. What is the forecast cost to deliver the remaining backlog?",
        vi: "Một nhóm agile ổn định tốn 40.000 đô la mỗi sprint hai tuần. Backlog còn lại có 270 story point và velocity trung bình là 30 điểm mỗi sprint. Chi phí dự báo để giao phần backlog còn lại là bao nhiêu?"
      },
      opts: [
        { en: "360,000 dollars, from nine sprints at 40,000 dollars each", vi: "360.000 đô la, từ chín sprint, mỗi sprint 40.000 đô la" },
        { en: "320,000 dollars, from eight sprints at 40,000 dollars each", vi: "320.000 đô la, từ tám sprint, mỗi sprint 40.000 đô la" },
        { en: "400,000 dollars, from ten sprints at 40,000 dollars each", vi: "400.000 đô la, từ mười sprint, mỗi sprint 40.000 đô la" },
        { en: "1,200,000 dollars, from 40,000 dollars times velocity", vi: "1.200.000 đô la, từ 40.000 đô la nhân với velocity" }
      ],
      a: 0,
      exp: "Đáp án đúng: số sprint còn lại = 270 / 30 = 9, nhân chi phí mỗi sprint 40.000 đô la bằng 360.000 đô la. Tám sprint (320.000) thiếu một sprint, nghĩa là giả định velocity cao hơn thực tế. Mười sprint (400.000) làm tròn lên không có cơ sở. 1.200.000 đô la nhân chi phí sprint với velocity, một phép tính vô nghĩa vì velocity đo khối lượng công việc, không đo tiền."
    },
    {
      id: "R86", domain: "process", area: "cost", topic: "Chi phí trì hoãn (cost of delay)",
      q: {
        en: "A product owner must sequence two features with equal development cost and duration. Feature X will earn 20,000 dollars per week once released; Feature Y will earn 8,000 dollars per week. Which sequencing is MOST appropriate?",
        vi: "Product owner phải sắp thứ tự hai tính năng có chi phí và thời gian phát triển bằng nhau. Tính năng X sẽ thu 20.000 đô la mỗi tuần sau khi phát hành; tính năng Y thu 8.000 đô la mỗi tuần. Cách sắp thứ tự nào phù hợp nhất?"
      },
      opts: [
        { en: "Release Y first because lower-value items carry less risk and help the team build momentum", vi: "Phát hành Y trước vì hạng mục giá trị thấp ít rủi ro hơn và giúp nhóm lấy đà" },
        { en: "Release them together in one big release so that both start earning revenue from the same date", vi: "Phát hành cả hai cùng lúc trong một đợt lớn để cả hai cùng bắt đầu sinh doanh thu từ một ngày" },
        { en: "Choose by the order in which the stakeholders asked for them, to keep the commitments fair", vi: "Chọn theo thứ tự các bên liên quan đã yêu cầu để giữ cam kết công bằng" },
        { en: "Release X first, since each week of delay costs 20,000 dollars instead of only 8,000 dollars", vi: "Phát hành X trước, vì mỗi tuần trì hoãn tốn 20.000 đô la thay vì chỉ 8.000 đô la" }
      ],
      a: 3,
      exp: "Đáp án đúng: khi chi phí và thời gian bằng nhau, ưu tiên hạng mục có chi phí trì hoãn (cost of delay) cao hơn, tức X (20.000 đô la mỗi tuần), vì mỗi tuần chậm mất nhiều giá trị hơn. Làm Y trước dựa trên lý do rủi ro không có trong dữ kiện và làm mất doanh thu. Gộp một đợt lớn kéo dài thời gian và trì hoãn cả hai. Sắp theo thứ tự yêu cầu bỏ qua giá trị, trái với ưu tiên theo giá trị của agile."
    },
    {
      id: "R87", domain: "process", area: "cost", topic: "Chi phí trực tiếp và gián tiếp",
      q: {
        en: "A contractor is preparing the cost estimate for a building project. Which item should be classified as an INDIRECT cost?",
        vi: "Một nhà thầu đang lập ước tính chi phí cho dự án xây dựng. Khoản nào nên được phân loại là chi phí gián tiếp?"
      },
      opts: [
        { en: "Wages of the electricians who install the wiring at this building during the project", vi: "Tiền công thợ điện lắp hệ thống dây điện tại tòa nhà này trong thời gian dự án" },
        { en: "Rent for the company head office, shared among all projects the company is running", vi: "Tiền thuê trụ sở công ty, chia sẻ cho mọi dự án mà công ty đang thực hiện" },
        { en: "Steel purchased specifically for the structural columns of the building under construction", vi: "Thép mua riêng cho các cột kết cấu của tòa nhà đang xây" },
        { en: "A subcontractor invoice for painting the interior walls of this building only", vi: "Hóa đơn nhà thầu phụ sơn tường nội thất chỉ riêng tòa nhà này" }
      ],
      a: 1,
      exp: "Đáp án đúng: chi phí gián tiếp (indirect cost) là chi phí chung cho nhiều dự án, không gán riêng cho một dự án, như thuê trụ sở công ty. Tiền công thợ điện làm trực tiếp cho tòa nhà này là chi phí trực tiếp. Thép mua riêng cho cột của tòa nhà cũng gán thẳng vào dự án nên là trực tiếp. Hóa đơn nhà thầu phụ sơn riêng tòa nhà này là chi phí trực tiếp."
    },
    {
      id: "R88", domain: "process", area: "cost", topic: "Cập nhật đường cơ sở chi phí",
      q: {
        en: "The change control board approved a change adding 30,000 dollars of work. The project manager did not change the cost baseline, and the next report shows a large unexplained variance. What should have been done?",
        vi: "Hội đồng kiểm soát thay đổi đã duyệt một thay đổi bổ sung 30.000 đô la công việc. PM không đổi đường cơ sở chi phí, và báo cáo tiếp theo cho thấy một chênh lệch lớn không giải thích được. Lẽ ra cần làm gì?"
      },
      opts: [
        { en: "Absorb the 30,000 dollars into the existing contingency so that the baseline never needs to change", vi: "Hấp thụ 30.000 đô la vào dự phòng hiện có để đường cơ sở không bao giờ phải đổi" },
        { en: "Update the cost baseline and related plans so performance is measured against the approved scope", vi: "Cập nhật đường cơ sở chi phí và các kế hoạch liên quan để hiệu suất được đo theo phạm vi đã duyệt" },
        { en: "Wait until the end of the project and report the extra cost as one adjustment in the final report", vi: "Chờ đến cuối dự án rồi báo khoản chi thêm như một điều chỉnh duy nhất trong báo cáo cuối" },
        { en: "Ask the customer to cover the 30,000 dollars as a separate invoice outside the project baseline", vi: "Đề nghị khách hàng trả 30.000 đô la bằng hóa đơn riêng ngoài đường cơ sở dự án" }
      ],
      a: 1,
      exp: "Đáp án đúng: sau khi thay đổi được duyệt, PM cập nhật đường cơ sở chi phí và các kế hoạch liên quan để chỉ số đo lường phản ánh đúng phạm vi mới. Hấp thụ vào dự phòng che giấu thay đổi và làm cạn dự phòng dành cho rủi ro. Chờ đến cuối dự án làm mất khả năng kiểm soát và báo cáo giữa kỳ sai lệch. Thu riêng ngoài đường cơ sở làm số liệu dự án không còn đầy đủ."
    },
    {
      id: "R89", domain: "process", area: "cost", topic: "Độ chính xác ước tính theo giai đoạn",
      q: {
        en: "At the end of initiation, a sponsor demands a firm, fixed cost figure for the whole project, although little scope detail exists. What is the BEST way to respond?",
        vi: "Khi kết thúc khởi động, nhà tài trợ đòi một con số chi phí chắc chắn, cố định cho toàn dự án dù mới có rất ít chi tiết phạm vi. Cách phản hồi tốt nhất là gì?"
      },
      opts: [
        { en: "Provide a single-point figure with no range, because ranges would make the project look poorly planned", vi: "Đưa một con số duy nhất không có khoảng, vì khoảng giá trị khiến dự án trông thiếu kế hoạch" },
        { en: "Delay the figure until all execution is complete so that it can be based on the actual costs recorded", vi: "Trì hoãn con số cho đến khi thực hiện xong để dựa trên chi phí thực tế đã ghi nhận" },
        { en: "Provide the figure promptly and add a five percent margin, since estimates always become exact later", vi: "Đưa con số ngay kèm biên năm phần trăm, vì ước tính về sau luôn trở nên chính xác" },
        { en: "Provide a rough order of magnitude range and explain that accuracy improves as the scope is defined", vi: "Đưa một khoảng ước tính sơ bộ (ROM) và giải thích độ chính xác sẽ tăng khi phạm vi được xác định rõ" }
      ],
      a: 3,
      exp: "Đáp án đúng: ở giai đoạn sớm, ước tính chỉ nên là một khoảng sơ bộ (rough order of magnitude), và độ chính xác tăng dần khi phạm vi được làm rõ (progressive elaboration). Con số đơn lẻ không có khoảng tạo kỳ vọng sai về độ chắc chắn. Chờ đến khi thực hiện xong thì không còn giá trị cho quyết định ngân sách. Thêm biên năm phần trăm cố định là tùy tiện, không phản ánh mức bất định thực của giai đoạn đầu."
    },
    {
      id: "R90", domain: "process", area: "cost", topic: "Chi phí cơ hội",
      q: {
        en: "An organisation can fund only one of two product initiatives. Initiative A is expected to return net benefits of 300,000 dollars and Initiative B 220,000 dollars. What is the opportunity cost of choosing Initiative A?",
        vi: "Một tổ chức chỉ đủ vốn cho một trong hai sáng kiến sản phẩm. Sáng kiến A kỳ vọng lợi ích ròng 300.000 đô la và sáng kiến B 220.000 đô la. Chi phí cơ hội của việc chọn A là bao nhiêu?"
      },
      opts: [
        { en: "220,000 dollars, the value of the best alternative that is given up", vi: "220.000 đô la, giá trị của phương án thay thế tốt nhất bị bỏ lỡ" },
        { en: "300,000 dollars, the total net benefits that Initiative A is expected to return", vi: "300.000 đô la, tổng lợi ích ròng mà sáng kiến A kỳ vọng đem lại" },
        { en: "80,000 dollars, the difference between the net benefits of the two initiatives", vi: "80.000 đô la, chênh lệch lợi ích ròng giữa hai sáng kiến" },
        { en: "520,000 dollars, the combined net benefits of both of the candidate initiatives", vi: "520.000 đô la, tổng lợi ích ròng của cả hai sáng kiến ứng viên" }
      ],
      a: 0,
      exp: "Đáp án đúng: chi phí cơ hội (opportunity cost) là giá trị của phương án tốt nhất bị bỏ khi chọn phương án khác, ở đây là 220.000 đô la của B. 300.000 đô la là lợi ích của chính phương án được chọn, không phải thứ bị bỏ. 80.000 đô la là phần chênh lệch lợi ích khi chọn A, không phải chi phí cơ hội. 520.000 đô la cộng cả hai là không đúng vì chỉ chọn được một sáng kiến."
    },
    {
      id: "R91", domain: "process", area: "cost", topic: "Tổng hợp chi phí (cost aggregation)",
      q: {
        en: "A project manager has estimated the costs of all activities within a work package. What is the next step toward building the cost baseline?",
        vi: "PM đã ước tính chi phí của mọi hoạt động trong một gói công việc. Bước tiếp theo để xây dựng đường cơ sở chi phí là gì?"
      },
      opts: [
        { en: "Add the management reserve to the work package costs and approve that total as the cost baseline", vi: "Cộng dự phòng quản lý vào chi phí gói công việc và duyệt tổng đó làm đường cơ sở chi phí" },
        { en: "Compare the figures to the sponsor's target and trim each activity until they match that amount", vi: "So các con số với mục tiêu của nhà tài trợ và cắt từng hoạt động cho đến khi khớp mức đó" },
        { en: "Aggregate the activity costs to work packages, then up to control accounts and the project level", vi: "Tổng hợp chi phí hoạt động lên gói công việc, rồi lên tài khoản kiểm soát và cấp dự án" },
        { en: "Convert the activity costs into a funding schedule and submit it to the finance department now", vi: "Chuyển chi phí hoạt động thành lịch cấp vốn và nộp ngay cho phòng tài chính" }
      ],
      a: 2,
      exp: "Đáp án đúng: tổng hợp chi phí (cost aggregation) cộng dồn chi phí hoạt động lên gói công việc, tài khoản kiểm soát rồi toàn dự án, sau đó phân tích dự phòng và phân bổ theo thời gian để có đường cơ sở. Dự phòng quản lý không nằm trong đường cơ sở chi phí. Cắt cho khớp mục tiêu của nhà tài trợ làm sai lệch ước tính thay vì phân tích. Lịch cấp vốn được lập sau khi đã có đường cơ sở, nên làm lúc này là quá sớm."
    },
    {
      id: "R92", domain: "process", area: "cost", topic: "Kỹ thuật giá trị (value engineering)",
      q: {
        en: "A product owner and team find that a premium component adds 40,000 dollars but supplies a function few users value. They want to cut the cost without losing required functionality. Which technique fits?",
        vi: "Product owner và nhóm nhận thấy một thành phần cao cấp tốn thêm 40.000 đô la nhưng cung cấp chức năng ít người dùng coi trọng. Họ muốn giảm chi phí mà không mất chức năng cần thiết. Kỹ thuật nào phù hợp?"
      },
      opts: [
        { en: "Crashing, which adds resources to critical activities to shorten their duration at extra cost", vi: "Crashing, thêm nguồn lực cho các hoạt động găng để rút ngắn thời gian với chi phí tăng thêm" },
        { en: "Fast tracking, which overlaps activities that were planned in sequence to compress the schedule", vi: "Fast tracking, cho chồng lấn các hoạt động vốn xếp tuần tự để nén tiến độ" },
        { en: "Reserve analysis, which compares the contingency remaining with the amount of risk remaining", vi: "Phân tích dự phòng, so sánh dự phòng còn lại với mức rủi ro còn lại" },
        { en: "Value engineering, which finds cheaper ways to deliver the same required function and value", vi: "Kỹ thuật giá trị (value engineering), tìm cách rẻ hơn để cung cấp cùng chức năng và giá trị cần thiết" }
      ],
      a: 3,
      exp: "Đáp án đúng: value engineering tìm phương án rẻ hơn mà vẫn đáp ứng chức năng và giá trị yêu cầu. Crashing và fast tracking là kỹ thuật nén tiến độ, không nhằm giảm chi phí và còn có thể làm tăng chi phí hoặc rủi ro. Phân tích dự phòng chỉ so sánh dự phòng với rủi ro còn lại, không làm giảm chi phí của một thành phần."
    },
    {
      id: "R93", domain: "process", area: "cost", topic: "Chỉ số SPI với story point",
      q: {
        en: "A hybrid team planned 120 story points by this milestone and has completed 90. Using story points as the unit of work, what is the schedule performance index and what does it mean?",
        vi: "Một nhóm hybrid đã lên kế hoạch 120 story point đến mốc này và hoàn thành 90. Dùng story point làm đơn vị công việc, chỉ số hiệu suất tiến độ là bao nhiêu và có nghĩa gì?"
      },
      opts: [
        { en: "1.33, found by dividing planned points by completed points, so the team is ahead of plan", vi: "1,33, tính bằng điểm kế hoạch chia điểm hoàn thành, nên nhóm đang vượt kế hoạch" },
        { en: "0.25, found by dividing the shortfall by the planned points, so the team is far behind plan", vi: "0,25, tính bằng phần thiếu hụt chia điểm kế hoạch, nên nhóm đang chậm xa so với kế hoạch" },
        { en: "0.75, found by dividing completed points by planned points, so the team is behind plan", vi: "0,75, tính bằng điểm hoàn thành chia điểm kế hoạch, nên nhóm đang chậm so với kế hoạch" },
        { en: "1.00, found by comparing the milestone dates only, so the team is exactly on plan", vi: "1,00, tính chỉ bằng so sánh ngày mốc, nên nhóm đúng kế hoạch" }
      ],
      a: 2,
      exp: "Đáp án đúng: SPI = EV / PV = 90 / 120 = 0,75, nhỏ hơn 1 nên nhóm chậm tiến độ. 1,33 đảo ngược tử số và mẫu số (PV / EV) nên kết luận sai chiều. 0,25 là tỷ lệ thiếu hụt (30 / 120), không phải SPI. 1,00 so sánh ngày mà bỏ qua khối lượng công việc thực tế đã hoàn thành."
    },
    {
      id: "B14", domain: "process", area: "cost", topic: "Tỷ lệ lợi ích - chi phí (BCR)",
      q: {
        en: "A steering committee compares two investment options by benefit-cost ratio. Option 1 has present value benefits of 900,000 dollars and costs of 750,000 dollars. Option 2 has benefits of 1,100,000 dollars and costs of 1,000,000 dollars. Which interpretation is correct?",
        vi: "Ban chỉ đạo so sánh hai phương án đầu tư theo tỷ lệ lợi ích - chi phí. Phương án 1 có lợi ích hiện giá 900.000 đô la và chi phí 750.000 đô la. Phương án 2 có lợi ích 1.100.000 đô la và chi phí 1.000.000 đô la. Cách diễn giải nào đúng?"
      },
      opts: [
        { en: "Option 2 is better because its benefits are larger in absolute terms and so create more value", vi: "Phương án 2 tốt hơn vì lợi ích tuyệt đối lớn hơn nên tạo ra nhiều giá trị hơn" },
        { en: "Option 1 is better because its ratio of 1.2 is higher than the ratio of 1.1 for Option 2", vi: "Phương án 1 tốt hơn vì tỷ lệ 1,2 cao hơn tỷ lệ 1,1 của phương án 2" },
        { en: "Option 2 is better because its higher costs signal a greater strategic value to the company", vi: "Phương án 2 tốt hơn vì chi phí cao hơn cho thấy giá trị chiến lược lớn hơn với công ty" },
        { en: "Neither is acceptable because both ratios are only slightly above one and so carry risk", vi: "Không phương án nào chấp nhận được vì cả hai tỷ lệ chỉ hơn một chút nên có rủi ro" }
      ],
      a: 1,
      exp: "Đáp án đúng: BCR = lợi ích / chi phí; phương án 1 là 900.000 / 750.000 = 1,2 và phương án 2 là 1.100.000 / 1.000.000 = 1,1. Tỷ lệ lớn hơn một là có lợi và càng cao càng tốt, nên phương án 1 hấp dẫn hơn. Lợi ích tuyệt đối lớn hơn không nói lên hiệu quả trên mỗi đồng chi phí. Chi phí cao không đồng nghĩa giá trị chiến lược cao. Tỷ lệ trên một vẫn là chấp nhận được; rủi ro cần được phân tích riêng, không phải lý do loại cả hai."
    },
    {
      id: "B15", domain: "process", area: "cost", topic: "Tỷ suất hoàn vốn nội bộ (IRR)",
      q: {
        en: "The organisation requires a minimum return of 12 percent on projects. Project X has an internal rate of return of 15 percent and Project Y has 9 percent. Both are otherwise similar. What should the project manager recommend?",
        vi: "Tổ chức yêu cầu mức sinh lời tối thiểu 12 phần trăm cho các dự án. Dự án X có tỷ suất hoàn vốn nội bộ 15 phần trăm và dự án Y là 9 phần trăm. Về các mặt khác hai dự án tương tự. PM nên khuyến nghị gì?"
      },
      opts: [
        { en: "Proceed with Project X and not Y, because only X exceeds the required minimum rate of return", vi: "Tiến hành dự án X chứ không phải Y, vì chỉ X vượt mức sinh lời tối thiểu yêu cầu" },
        { en: "Proceed with Project Y, because a lower rate of return implies a lower financial exposure", vi: "Tiến hành dự án Y, vì tỷ suất hoàn vốn thấp hơn hàm ý mức rủi ro tài chính thấp hơn" },
        { en: "Proceed with both projects, because any positive rate of return adds value to the company", vi: "Tiến hành cả hai dự án vì mọi tỷ suất hoàn vốn dương đều tạo thêm giá trị cho công ty" },
        { en: "Reject both projects until their net present value is recalculated using a rate of zero", vi: "Bác bỏ cả hai dự án cho đến khi tính lại giá trị hiện tại ròng với tỷ lệ bằng không" }
      ],
      a: 0,
      exp: "Đáp án đúng: dự án có IRR cao hơn ngưỡng yêu cầu của tổ chức (hurdle rate 12 phần trăm) mới nên được chọn, nên X được chấp nhận và Y bị loại. Tỷ suất thấp hơn không đồng nghĩa với rủi ro thấp hơn; nó chỉ cho thấy sinh lời kém. Nhận mọi dự án có lợi nhuận dương bỏ qua tiêu chí của tổ chức và chi phí vốn. Tính NPV với tỷ lệ bằng không bỏ qua giá trị thời gian của tiền."
    },
    {
      id: "P50", domain: "business", area: "risk", topic: "An toàn tâm lý khi báo rủi ro",
      q: {
        en: "On an agile project, team members rarely raise risks, and a previous problem was blamed on the person who warned about it. A serious integration risk surfaced only after it hit. What is the BEST way to improve risk reporting?",
        vi: "Trong một dự án agile, các thành viên hiếm khi nêu rủi ro, và một sự cố trước đây bị quy lỗi cho chính người đã cảnh báo. Một rủi ro tích hợp nghiêm trọng chỉ lộ ra sau khi đã xảy ra. Cách tốt nhất để cải thiện việc báo rủi ro là gì?"
      },
      opts: [
        { en: "Make every team member sign a statement promising to report any risk within one day of noticing it", vi: "Bắt mọi thành viên ký cam kết sẽ báo bất kỳ rủi ro nào trong vòng một ngày kể từ khi nhận ra" },
        { en: "Build psychological safety by thanking those who raise risks and addressing them without blame", vi: "Xây dựng an toàn tâm lý bằng cách cảm ơn người nêu rủi ro và xử lý rủi ro không đổ lỗi" },
        { en: "Require the team lead to review all work personally so that risks are found before the team does", vi: "Yêu cầu trưởng nhóm tự xem xét mọi sản phẩm để tìm ra rủi ro trước khi nhóm phát hiện" },
        { en: "Reward the team member who raises the most risks each sprint with a monthly bonus payment", vi: "Thưởng thành viên nêu nhiều rủi ro nhất mỗi sprint bằng khoản thưởng hằng tháng" }
      ],
      a: 1,
      exp: "Đáp án đúng: khi nỗi sợ bị đổ lỗi ngăn người ta nêu rủi ro, giải pháp gốc là xây dựng an toàn tâm lý (psychological safety), ghi nhận người cảnh báo và xử lý vấn đề không đổ lỗi. Cam kết ký tên là ép buộc nhưng không xóa nỗi sợ. Trưởng nhóm tự kiểm tra mọi thứ không mở rộng được và đi ngược nhóm tự tổ chức. Thưởng theo số rủi ro khuyến khích báo nhiều chứ không báo đúng và có thể làm méo dữ liệu."
    },
    {
      id: "P51", domain: "business", area: "risk", topic: "Nhà tài trợ gạt bỏ rủi ro đã leo thang",
      q: {
        en: "You escalated a high-impact supplier risk to the sponsor, who dismissed it as unlikely and told you to stop worrying. Your analysis still shows high exposure. What should you do?",
        vi: "Anh/chị đã leo thang một rủi ro nhà cung cấp có tác động lớn lên nhà tài trợ, người này gạt đi vì cho là khó xảy ra và bảo đừng lo. Phân tích của anh/chị vẫn cho thấy mức phơi nhiễm cao. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Record the risk and the sponsor's decision, share your analysis, and keep monitoring with triggers", vi: "Ghi nhận rủi ro và quyết định của nhà tài trợ, chia sẻ phân tích và tiếp tục theo dõi với các dấu hiệu kích hoạt" },
        { en: "Remove the risk from the register since the sponsor has formally decided that it is not a concern", vi: "Xóa rủi ro khỏi sổ đăng ký vì nhà tài trợ đã chính thức quyết định đó không phải mối lo" },
        { en: "Go over the sponsor's head and brief the board directly about the supplier risk this week", vi: "Vượt cấp nhà tài trợ và báo thẳng hội đồng quản trị về rủi ro nhà cung cấp trong tuần này" },
        { en: "Quietly add extra cost to the team's estimates to create a hidden buffer for the supplier risk", vi: "Lặng lẽ thêm chi phí vào ước tính của nhóm để tạo một khoản đệm ngầm cho rủi ro nhà cung cấp" }
      ],
      a: 0,
      exp: "Đáp án đúng: PM ghi nhận rủi ro và quyết định của nhà tài trợ, chia sẻ phân tích dữ kiện và tiếp tục theo dõi với dấu hiệu kích hoạt (trigger), để có thể hành động ngay khi tình hình đổi. Xóa rủi ro khỏi sổ là che đi thông tin thực. Vượt cấp lên hội đồng quản trị ngay là leo thang quá sớm và phá quan hệ. Thêm đệm ngầm vào ước tính là thiếu minh bạch, trái nguyên tắc dự phòng được quản lý công khai."
    },
    {
      id: "P52", domain: "business", area: "risk", topic: "Thành viên nêu lo ngại trong daily stand-up",
      q: {
        en: "During the daily stand-up, a junior tester says she is worried that a third-party payment API behaves oddly under load. You think it is unlikely to matter. What should you do?",
        vi: "Trong buổi daily stand-up, một tester mới vào nghề nói cô lo ngại API thanh toán của bên thứ ba hoạt động bất thường khi tải cao. Anh/chị nghĩ khó có ảnh hưởng. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Tell her that the architect has already approved the API, so the matter is considered closed", vi: "Nói với cô rằng kiến trúc sư đã chấp thuận API này, nên vấn đề coi như đã đóng" },
        { en: "Thank her and suggest she raise it again next sprint if the behaviour is still happening", vi: "Cảm ơn cô và gợi ý nêu lại vào sprint sau nếu hành vi đó vẫn còn xảy ra" },
        { en: "Add it to the backlog as a low priority item and move on to the next stand-up topic", vi: "Thêm vào backlog như hạng mục ưu tiên thấp và chuyển sang chủ đề tiếp theo của stand-up" },
        { en: "Thank her, log the risk, and have the team assess its probability and impact using evidence", vi: "Cảm ơn cô, ghi nhận rủi ro và để nhóm đánh giá xác suất và tác động dựa trên bằng chứng" }
      ],
      a: 3,
      exp: "Đáp án đúng: ghi nhận lo ngại như một rủi ro tiềm ẩn và để nhóm đánh giá bằng bằng chứng, vừa tôn trọng đóng góp vừa phân tích trước khi quyết định. Dùng uy quyền của kiến trúc sư để đóng vấn đề làm người nêu ý kiến mất động lực và bỏ qua dữ kiện mới. Bảo nêu lại sau trì hoãn việc đánh giá khi rủi ro có thể gây hậu quả sớm. Đẩy vào backlog ưu tiên thấp là phân loại mà chưa phân tích."
    },
    {
      id: "P53", domain: "business", area: "risk", topic: "Thiên kiến lạc quan trong hội thảo rủi ro",
      q: {
        en: "At a risk workshop, the team lead insists that no significant threats exist because the team delivered a similar project easily last year. Others stay silent. What is the BEST way to proceed?",
        vi: "Tại buổi hội thảo rủi ro, trưởng nhóm khẳng định không có mối đe dọa đáng kể vì năm ngoái nhóm đã giao dự án tương tự dễ dàng. Những người khác im lặng. Cách tiếp tục tốt nhất là gì?"
      },
      opts: [
        { en: "Accept the team lead's view, since he has the most experience with this type of project work", vi: "Chấp nhận quan điểm của trưởng nhóm vì anh có nhiều kinh nghiệm nhất với loại dự án này" },
        { en: "End the workshop and let the sponsor decide which risks must be recorded in the risk register", vi: "Kết thúc hội thảo và để nhà tài trợ quyết định rủi ro nào phải ghi vào sổ đăng ký" },
        { en: "Use structured techniques such as assumption checks and a pre-mortem to draw out different views", vi: "Dùng các kỹ thuật có cấu trúc như kiểm tra giả định và pre-mortem để khơi ra các quan điểm khác nhau" },
        { en: "Copy the risk list from last year's project and ask everyone to approve it without changes", vi: "Sao danh sách rủi ro của dự án năm ngoái và yêu cầu mọi người duyệt mà không sửa" }
      ],
      a: 2,
      exp: "Đáp án đúng: kỹ thuật có cấu trúc như kiểm tra giả định và pre-mortem (hình dung dự án đã thất bại rồi tìm nguyên nhân) giúp vượt thiên kiến lạc quan và khai thác ý kiến của người đang im lặng. Chấp nhận quan điểm một người dù nhiều kinh nghiệm bỏ qua rủi ro riêng của dự án này. Giao nhà tài trợ quyết định rủi ro là bỏ quá trình nhận diện của nhóm. Sao danh sách năm trước mà không điều chỉnh bỏ sót đặc thù hiện tại."
    },
    {
      id: "P54", domain: "business", area: "risk", topic: "Chủ rủi ro không hành động",
      q: {
        en: "In an agile project, a team member was named owner of a mitigation action due by the end of the sprint. Nothing has happened and the risk's trigger date is approaching. What should you do FIRST?",
        vi: "Trong dự án agile, một thành viên được giao làm chủ rủi ro cho hành động giảm thiểu hạn cuối sprint. Chưa có gì được làm và ngày kích hoạt rủi ro đang đến gần. Việc đầu tiên anh/chị nên làm là gì?"
      },
      opts: [
        { en: "Take the action over yourself immediately and tell the owner that it is no longer their duty", vi: "Tự làm hành động đó ngay và nói với chủ rủi ro rằng việc này không còn là trách nhiệm của họ" },
        { en: "Replace the owner in the risk register without discussion so the record shows an active owner", vi: "Thay chủ rủi ro trong sổ đăng ký mà không trao đổi để hồ sơ luôn có người phụ trách" },
        { en: "Report the owner to their functional manager and ask for a formal review of their performance", vi: "Báo chủ rủi ro lên quản lý chức năng và đề nghị đánh giá chính thức hiệu suất của họ" },
        { en: "Talk with the owner to learn what blocks the action, then agree on support and a new date", vi: "Trao đổi với chủ rủi ro để biết điều gì đang cản trở, rồi thống nhất hỗ trợ và ngày mới" }
      ],
      a: 3,
      exp: "Đáp án đúng: người lãnh đạo phục vụ tìm hiểu trở ngại trước, rồi thống nhất hỗ trợ và mốc mới để hành động kịp trước dấu hiệu kích hoạt. Tự làm thay phá tinh thần tự chủ của nhóm và không giải quyết nguyên nhân. Đổi chủ rủi ro mà không trao đổi chỉ che vấn đề và gây mất niềm tin. Báo lên quản lý chức năng ngay là leo thang quá sớm khi chưa nói chuyện trực tiếp."
    },
    {
      id: "P55", domain: "business", area: "risk", topic: "Rủi ro phụ thuộc người chủ chốt",
      q: {
        en: "Only one senior engineer understands a legacy module the product depends on. She is reluctant to share her knowledge because she fears becoming replaceable. How should you handle this risk?",
        vi: "Chỉ một kỹ sư cấp cao hiểu một mô-đun cũ mà sản phẩm phụ thuộc vào. Cô ngần ngại chia sẻ kiến thức vì sợ trở nên có thể thay thế. Anh/chị nên xử lý rủi ro này thế nào?"
      },
      opts: [
        { en: "Document her module by assigning a junior member to copy her files without involving her at all", vi: "Lập tài liệu mô-đun của cô bằng cách giao một thành viên mới sao chép tệp mà không có sự tham gia của cô" },
        { en: "Address her concern, recognise her expertise, and arrange pairing so that knowledge spreads gradually", vi: "Giải quyết mối lo của cô, ghi nhận chuyên môn và bố trí làm việc cặp để kiến thức lan truyền dần" },
        { en: "Warn her that refusing to share what she knows will be recorded in her annual performance review", vi: "Cảnh báo rằng việc từ chối chia sẻ hiểu biết sẽ được ghi vào đánh giá hiệu suất hằng năm của cô" },
        { en: "Accept the dependency, because she has never left before and a plan would therefore be unnecessary", vi: "Chấp nhận sự phụ thuộc vì cô chưa từng nghỉ việc nên không cần lập kế hoạch" }
      ],
      a: 1,
      exp: "Đáp án đúng: giải quyết nỗi sợ cốt lõi, ghi nhận giá trị chuyên môn và dùng làm việc cặp (pairing) để chia sẻ kiến thức dần dần, giảm rủi ro phụ thuộc mà vẫn giữ được động lực. Sao tệp lén lút không chuyển được tri thức ngầm và phá vỡ niềm tin. Đe dọa bằng đánh giá hiệu suất là ép buộc, làm quan hệ xấu đi. Chấp nhận phụ thuộc vì chưa xảy ra là bỏ qua một rủi ro đã nhận diện."
    },
    {
      id: "R94", domain: "business", area: "risk", topic: "Kế hoạch quản lý rủi ro",
      q: {
        en: "Before identifying any risks on a new project, which document defines the methodology, roles, risk categories, and the definitions of probability and impact levels?",
        vi: "Trước khi nhận diện bất kỳ rủi ro nào của dự án mới, tài liệu nào xác định phương pháp, vai trò, phân loại rủi ro và định nghĩa các mức xác suất và tác động?"
      },
      opts: [
        { en: "The risk register, which lists the identified risks along with their owners and planned responses", vi: "Sổ đăng ký rủi ro, liệt kê các rủi ro đã nhận diện cùng chủ rủi ro và ứng phó dự kiến" },
        { en: "The project charter, which records the high-level risks known at the time the project was formally approved", vi: "Điều lệ dự án, ghi các rủi ro mức cao đã biết khi dự án được phê duyệt chính thức" },
        { en: "The risk management plan, which describes how risk management activities are structured and performed", vi: "Kế hoạch quản lý rủi ro, mô tả cách các hoạt động quản lý rủi ro được tổ chức và thực hiện" },
        { en: "The risk report, which summarises overall project risk exposure for the stakeholders each month", vi: "Báo cáo rủi ro, tóm tắt mức phơi nhiễm rủi ro tổng thể của dự án cho các bên liên quan hằng tháng" }
      ],
      a: 2,
      exp: "Đáp án đúng: kế hoạch quản lý rủi ro (risk management plan) xác định phương pháp, vai trò, phân loại, ngưỡng xác suất và tác động trước khi nhận diện rủi ro. Sổ đăng ký rủi ro là kết quả của việc nhận diện, được lập sau. Điều lệ dự án chỉ ghi rủi ro mức cao ban đầu. Báo cáo rủi ro là sản phẩm tóm tắt trong quá trình giám sát, không định nghĩa phương pháp."
    },
    {
      id: "R95", domain: "business", area: "risk", topic: "Cơ cấu phân rã rủi ro (RBS)",
      q: {
        en: "A project manager wants to organise identified risks by source, such as technical, external, organisational and project management, so that patterns of exposure can be seen. Which tool does this?",
        vi: "PM muốn tổ chức các rủi ro đã nhận diện theo nguồn, như kỹ thuật, bên ngoài, tổ chức và quản lý dự án, để thấy các dạng phơi nhiễm. Công cụ nào làm việc này?"
      },
      opts: [
        { en: "A risk breakdown structure, a hierarchical decomposition of risk by category and subcategory", vi: "Cơ cấu phân rã rủi ro, phân rã phân cấp rủi ro theo nhóm và nhóm con" },
        { en: "A work breakdown structure, a decomposition of deliverables into manageable work packages", vi: "Cơ cấu phân rã công việc, phân rã sản phẩm bàn giao thành các gói công việc dễ quản lý" },
        { en: "A resource breakdown structure, a hierarchy of resources organised by type and category", vi: "Cơ cấu phân rã nguồn lực, phân cấp nguồn lực được tổ chức theo loại và nhóm" },
        { en: "An organisational breakdown structure, a hierarchy that links work packages to teams", vi: "Cơ cấu phân rã tổ chức, phân cấp liên kết các gói công việc với các nhóm" }
      ],
      a: 0,
      exp: "Đáp án đúng: cơ cấu phân rã rủi ro (RBS) phân cấp rủi ro theo nguồn hoặc nhóm, giúp thấy khu vực phơi nhiễm lớn và hỗ trợ nhận diện. WBS phân rã sản phẩm bàn giao và công việc, không phân loại rủi ro. Cơ cấu phân rã nguồn lực (RBS về nguồn lực) tổ chức nguồn lực theo loại. Cơ cấu phân rã tổ chức (OBS) liên kết công việc với đơn vị chịu trách nhiệm."
    },
    {
      id: "R96", domain: "business", area: "risk", topic: "Kỹ thuật Delphi",
      q: {
        en: "Experts in different countries must give opinions on technology risks, but a dominant expert would sway a live meeting. Which technique reduces that bias?",
        vi: "Các chuyên gia ở nhiều quốc gia phải cho ý kiến về rủi ro công nghệ, nhưng một chuyên gia áp đảo sẽ lôi kéo cuộc họp trực tiếp. Kỹ thuật nào giảm thiên kiến đó?"
      },
      opts: [
        { en: "The Delphi technique, where experts respond anonymously in rounds and a facilitator summarises", vi: "Kỹ thuật Delphi, trong đó các chuyên gia trả lời ẩn danh theo vòng và người điều phối tổng hợp" },
        { en: "A live brainstorming session where the most senior expert speaks first to set the direction", vi: "Một buổi brainstorming trực tiếp trong đó chuyên gia cấp cao nhất phát biểu trước để định hướng" },
        { en: "A SWOT analysis completed jointly by all the experts in a single face-to-face workshop", vi: "Một phân tích SWOT do tất cả chuyên gia cùng hoàn thành trong một workshop trực tiếp" },
        { en: "A root cause analysis performed by the project manager alone after reading the expert CVs", vi: "Một phân tích nguyên nhân gốc do một mình PM thực hiện sau khi đọc hồ sơ của chuyên gia" }
      ],
      a: 0,
      exp: "Đáp án đúng: kỹ thuật Delphi thu ý kiến chuyên gia ẩn danh qua nhiều vòng, có người điều phối tổng hợp, nên giảm ảnh hưởng của người áp đảo. Brainstorming trực tiếp với người cấp cao nói trước làm nặng thêm sự thiên lệch. SWOT chung trong workshop vẫn chịu động lực nhóm và không phải kỹ thuật giảm thiên kiến. Phân tích nguyên nhân gốc do PM làm một mình bỏ qua ý kiến chuyên gia."
    },
    {
      id: "R97", domain: "business", area: "risk", topic: "Phân tích giả định",
      q: {
        en: "An agile release plan assumes that a partner team will deliver an API by the end of sprint 3, but there is no written commitment. What should you do?",
        vi: "Kế hoạch phát hành agile giả định một nhóm đối tác sẽ giao API vào cuối sprint 3, nhưng không có cam kết bằng văn bản. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Treat the assumption as a fact, since the partner team has delivered on time on earlier occasions", vi: "Coi giả định là sự thật vì nhóm đối tác trước đây đã giao đúng hạn" },
        { en: "Remove the assumption from the plan so that nobody questions an unconfirmed dependency later", vi: "Xóa giả định khỏi kế hoạch để không ai thắc mắc về phụ thuộc chưa xác nhận sau này" },
        { en: "Test the assumption's validity with the partner, and log any uncertainty as a risk to be managed", vi: "Kiểm tra tính hợp lệ của giả định với đối tác và ghi mọi bất định như một rủi ro cần quản lý" },
        { en: "Add one extra sprint at the end of the release to cover the delay without further analysis", vi: "Thêm một sprint dự trữ cuối đợt phát hành để bù trễ mà không phân tích thêm" }
      ],
      a: 2,
      exp: "Đáp án đúng: phân tích giả định (assumption analysis) kiểm tra độ hợp lệ của giả định, và phần bất định được ghi nhận thành rủi ro để quản lý. Coi giả định là sự thật chỉ dựa trên thói quen quá khứ là chủ quan. Xóa giả định khỏi kế hoạch che đi phụ thuộc thực tế nhưng không loại bỏ rủi ro. Thêm sprint dự trữ mà chưa phân tích là thêm đệm tùy tiện, tốn chi phí."
    },
    {
      id: "R98", domain: "business", area: "risk", topic: "Ma trận xác suất - tác động",
      q: {
        en: "Fifteen identified risks need to be ranked quickly and consistently, using agreed definitions of low, medium and high. Which tool is MOST appropriate?",
        vi: "Mười lăm rủi ro đã nhận diện cần được xếp hạng nhanh và nhất quán, dùng các định nghĩa thấp, trung bình, cao đã thống nhất. Công cụ nào phù hợp nhất?"
      },
      opts: [
        { en: "Monte Carlo simulation, which models the combined effect of the risks on the finish date", vi: "Mô phỏng Monte Carlo, mô hình hóa tác động tổng hợp của các rủi ro lên ngày kết thúc" },
        { en: "A probability and impact matrix, which rates each risk against agreed scales and ranks them", vi: "Ma trận xác suất - tác động, đánh giá từng rủi ro theo các thang đã thống nhất và xếp hạng" },
        { en: "A tornado diagram, which ranks uncertain variables by their effect on one project objective", vi: "Biểu đồ tornado, xếp hạng các biến bất định theo ảnh hưởng của chúng lên một mục tiêu dự án" },
        { en: "Decision tree analysis, which calculates expected value for each path between alternatives", vi: "Phân tích cây quyết định, tính giá trị kỳ vọng cho từng nhánh giữa các phương án" }
      ],
      a: 1,
      exp: "Đáp án đúng: ma trận xác suất - tác động (probability and impact matrix) là công cụ phân tích định tính nhanh, nhất quán, xếp hạng rủi ro theo thang đã thống nhất. Mô phỏng Monte Carlo là phân tích định lượng, tốn công và cần dữ liệu sâu hơn. Biểu đồ tornado dùng cho phân tích độ nhạy của biến bất định, không xếp hạng từng rủi ro. Cây quyết định so sánh phương án bằng giá trị kỳ vọng."
    },
    {
      id: "R99", domain: "business", area: "risk", topic: "Mức độ khẩn cấp của rủi ro",
      q: {
        en: "During release planning, several risks have the same score on the matrix. One could occur in the next two weeks, while the others would not arise for months. How should the project manager prioritise?",
        vi: "Trong lập kế hoạch phát hành, nhiều rủi ro có cùng điểm trên ma trận. Một rủi ro có thể xảy ra trong hai tuần tới, các rủi ro khác vài tháng nữa mới phát sinh. PM nên ưu tiên thế nào?"
      },
      opts: [
        { en: "Give all the risks equal attention until quantitative analysis separates them by cost exposure", vi: "Dành sự chú ý ngang nhau cho mọi rủi ro cho đến khi phân tích định lượng tách chúng theo mức phơi nhiễm chi phí" },
        { en: "Start with the risk that has the highest potential impact, whatever time frame is involved", vi: "Bắt đầu với rủi ro có tác động tiềm tàng cao nhất, bất kể khung thời gian" },
        { en: "Respond first to the risk with the least expensive response, to save the budget for others", vi: "Ứng phó trước với rủi ro có phương án rẻ nhất để dành ngân sách cho các rủi ro khác" },
        { en: "Treat the risk with the nearest time window as more urgent and plan its response first", vi: "Coi rủi ro có khung thời gian gần nhất là khẩn cấp hơn và lập phương án ứng phó trước" }
      ],
      a: 3,
      exp: "Đáp án đúng: mức độ khẩn cấp (urgency) của rủi ro gắn với thời gian có thể xảy ra, nên khi điểm bằng nhau, rủi ro gần nhất cần được ứng phó trước. Chia đều sự chú ý trì hoãn việc xử lý rủi ro đang cận kề. Chọn theo tác động cao nhất bỏ qua yếu tố thời gian đã tạo ra sự chênh lệch. Chọn theo phương án rẻ nhất là tiêu chí không liên quan đến mức độ rủi ro."
    },
    {
      id: "R100", domain: "business", area: "risk", topic: "Phân tích độ nhạy",
      q: {
        en: "You have a cost model with many uncertain inputs and want to know which single input has the greatest potential effect on the total cost, to focus response effort. Which technique fits?",
        vi: "Anh/chị có một mô hình chi phí với nhiều đầu vào bất định và muốn biết đầu vào nào có tác động tiềm tàng lớn nhất lên tổng chi phí để tập trung nỗ lực ứng phó. Kỹ thuật nào phù hợp?"
      },
      opts: [
        { en: "Decision tree analysis, comparing the expected values of the alternative paths available to the team", vi: "Phân tích cây quyết định, so sánh giá trị kỳ vọng của các nhánh phương án sẵn có cho nhóm" },
        { en: "A probability and impact matrix, rating each input's likelihood and consequence by category", vi: "Ma trận xác suất - tác động, đánh giá khả năng xảy ra và hậu quả của từng đầu vào theo nhóm" },
        { en: "Sensitivity analysis, usually shown on a tornado diagram, ranking inputs by their influence", vi: "Phân tích độ nhạy, thường thể hiện bằng biểu đồ tornado, xếp hạng đầu vào theo mức ảnh hưởng" },
        { en: "A risk audit, examining how effectively the team applies the planned risk management process", vi: "Kiểm toán rủi ro, xem xét nhóm áp dụng quy trình quản lý rủi ro đã định hiệu quả đến đâu" }
      ],
      a: 2,
      exp: "Đáp án đúng: phân tích độ nhạy (sensitivity analysis), thường vẽ bằng biểu đồ tornado, cho biết biến bất định nào ảnh hưởng nhiều nhất đến kết quả. Cây quyết định so sánh các lựa chọn bằng giá trị kỳ vọng, không xếp hạng đầu vào. Ma trận xác suất - tác động đánh giá từng rủi ro, không đo mức ảnh hưởng lên tổng chi phí. Kiểm toán rủi ro đánh giá quy trình, không phân tích mô hình chi phí."
    },
    {
      id: "R101", domain: "business", area: "risk", topic: "Mô phỏng Monte Carlo",
      q: {
        en: "A Monte Carlo simulation of a release schedule shows an 80 percent probability of finishing by 30 September and a 50 percent probability of finishing by 12 September. The sponsor wants high confidence in the commitment. What is the BEST interpretation?",
        vi: "Mô phỏng Monte Carlo của lịch phát hành cho thấy xác suất 80 phần trăm hoàn thành trước 30/9 và 50 phần trăm trước 12/9. Nhà tài trợ muốn cam kết có độ tin cậy cao. Cách diễn giải tốt nhất là gì?"
      },
      opts: [
        { en: "Commit to 12 September, since the 50 percent date is the most realistic single finish date", vi: "Cam kết ngày 12/9 vì mốc 50 phần trăm là ngày kết thúc đơn lẻ thực tế nhất" },
        { en: "Commit to the earliest date in the simulation to motivate the team toward a faster delivery", vi: "Cam kết ngày sớm nhất trong mô phỏng để thúc đẩy nhóm giao hàng nhanh hơn" },
        { en: "Ignore the simulation and use the three-point estimate of the longest activity chain instead", vi: "Bỏ qua mô phỏng và dùng ước tính ba điểm của chuỗi hoạt động dài nhất thay thế" },
        { en: "Commit to 30 September for high confidence, and keep 12 September as an internal target", vi: "Cam kết ngày 30/9 để có độ tin cậy cao, và giữ ngày 12/9 làm mục tiêu nội bộ" }
      ],
      a: 3,
      exp: "Đáp án đúng: mô phỏng Monte Carlo cho phân bố xác suất; muốn độ tin cậy cao thì cam kết ở mốc xác suất cao (80 phần trăm là 30/9) và dùng mốc 50 phần trăm làm mục tiêu nội bộ. Cam kết ở mốc 50 phần trăm nghĩa là có khả năng ngang nhau để trễ. Cam kết ngày sớm nhất làm tăng rủi ro vỡ cam kết. Bỏ mô phỏng để dùng ước tính của một chuỗi hoạt động bỏ qua tác động tổng hợp của bất định."
    },
    {
      id: "R102", domain: "business", area: "risk", topic: "Kiểm toán rủi ro",
      q: {
        en: "The project is halfway through, and the PMO asks whether the team's risk management process is being followed and is effective. Which activity answers that question?",
        vi: "Dự án đã đi được nửa chặng, và PMO hỏi liệu quy trình quản lý rủi ro của nhóm có được tuân thủ và có hiệu quả không. Hoạt động nào trả lời câu hỏi đó?"
      },
      opts: [
        { en: "A risk audit, examining the effectiveness of risk responses and of the risk management process", vi: "Kiểm toán rủi ro, xem xét hiệu quả của các ứng phó rủi ro và của quy trình quản lý rủi ro" },
        { en: "A risk reassessment, rescoring the probability and impact of each risk in the register", vi: "Đánh giá lại rủi ro, chấm lại xác suất và tác động của từng rủi ro trong sổ đăng ký" },
        { en: "A variance analysis, comparing planned and actual cost and schedule performance figures every month", vi: "Phân tích chênh lệch, so sánh số liệu hiệu suất chi phí và tiến độ kế hoạch với thực tế hằng tháng" },
        { en: "A lessons learned session, capturing knowledge for future projects once the work ends", vi: "Buổi bài học kinh nghiệm, thu thập tri thức cho các dự án sau khi công việc kết thúc" }
      ],
      a: 0,
      exp: "Đáp án đúng: kiểm toán rủi ro (risk audit) đánh giá hiệu quả của các ứng phó và của chính quy trình quản lý rủi ro. Đánh giá lại rủi ro chấm điểm lại từng rủi ro chứ không kiểm tra quy trình. Phân tích chênh lệch xem xét hiệu suất chi phí và tiến độ. Bài học kinh nghiệm thu thập tri thức cho dự án sau, không đánh giá tuân thủ quy trình giữa chừng."
    },
    {
      id: "R103", domain: "business", area: "risk", topic: "Dấu hiệu kích hoạt rủi ro",
      q: {
        en: "The team has a contingent response planned to switch to a backup hosting provider if the primary provider fails repeatedly. When should the plan be executed?",
        vi: "Nhóm có sẵn một ứng phó dự phòng là chuyển sang nhà cung cấp lưu trữ thay thế nếu nhà cung cấp chính liên tục gặp sự cố. Khi nào nên thực thi kế hoạch này?"
      },
      opts: [
        { en: "Right away, because acting before any failure removes all uncertainty and avoids later costs", vi: "Ngay lập tức, vì hành động trước khi có sự cố loại bỏ mọi bất định và tránh chi phí sau này" },
        { en: "When the trigger condition set for the risk occurs, such as outages exceeding an agreed limit", vi: "Khi điều kiện kích hoạt đã đặt cho rủi ro xảy ra, như số lần ngừng vượt giới hạn đã thỏa thuận" },
        { en: "Only once the sponsor has asked for it in writing at a regular steering committee meeting", vi: "Chỉ khi nhà tài trợ đề nghị bằng văn bản tại một buổi họp chỉ đạo định kỳ" },
        { en: "At the next scheduled risk review meeting, whether or not any warning sign has appeared", vi: "Tại buổi rà soát rủi ro định kỳ kế tiếp, dù có dấu hiệu cảnh báo hay không" }
      ],
      a: 1,
      exp: "Đáp án đúng: ứng phó dự phòng (contingent response) chỉ thực thi khi điều kiện kích hoạt (trigger) đã định xảy ra, để tránh tốn chi phí vô ích. Hành động ngay khi chưa có sự cố biến ứng phó dự phòng thành phòng ngừa tốn kém. Chờ văn bản của nhà tài trợ làm chậm phản ứng khi kế hoạch đã được duyệt. Chỉ hành động ở buổi họp kế tiếp, bất kể dấu hiệu, tách hành động khỏi tình hình thực tế."
    },
    {
      id: "R104", domain: "business", area: "risk", topic: "Backlog điều chỉnh theo rủi ro",
      q: {
        en: "An agile team has two backlog items of equal business value. One involves an unproven technology with high uncertainty; the other is routine. How should the product owner order them?",
        vi: "Một nhóm agile có hai hạng mục backlog giá trị kinh doanh bằng nhau. Một hạng mục dùng công nghệ chưa được kiểm chứng, bất định cao; hạng mục kia là việc thường lệ. Product owner nên sắp thứ tự thế nào?"
      },
      opts: [
        { en: "Place the high-risk item earlier so that uncertainty is reduced while there is time to adapt", vi: "Đặt hạng mục rủi ro cao sớm hơn để giảm bất định khi còn thời gian thích ứng" },
        { en: "Place the routine item first, since quick wins are always preferable regardless of the risk", vi: "Đặt hạng mục thường lệ trước vì thắng nhanh luôn được ưu tiên bất kể rủi ro" },
        { en: "Leave the risky item to the last sprint, when the team will have learned the most overall", vi: "Để hạng mục rủi ro đến sprint cuối, khi nhóm đã học được nhiều nhất" },
        { en: "Remove the risky item from the backlog until the stakeholders ask for it again in future", vi: "Gỡ hạng mục rủi ro khỏi backlog cho đến khi các bên liên quan hỏi lại sau này" }
      ],
      a: 0,
      exp: "Đáp án đúng: backlog điều chỉnh theo rủi ro (risk-adjusted backlog) đưa hạng mục bất định cao lên sớm để học và điều chỉnh khi còn nhiều lựa chọn. Làm việc thường lệ trước chỉ dồn bất định về cuối, lúc khó đổi hướng. Để rủi ro đến sprint cuối làm sự cố xuất hiện khi không còn thời gian phản ứng. Gỡ hạng mục ra khỏi backlog là né rủi ro mà không đánh giá giá trị của nó."
    },
    {
      id: "R105", domain: "business", area: "risk", topic: "Kế hoạch dự phòng (fallback)",
      q: {
        en: "A contingency response was triggered and executed for a delivery risk, but the risk is still affecting the work. Which plan should the team apply NEXT?",
        vi: "Một ứng phó dự phòng đã được kích hoạt và thực hiện cho rủi ro giao hàng, nhưng rủi ro vẫn đang ảnh hưởng đến công việc. Nhóm nên áp dụng kế hoạch nào tiếp theo?"
      },
      opts: [
        { en: "A risk transference plan, shifting the remaining impact to a third party through insurance", vi: "Kế hoạch chuyển giao rủi ro, chuyển phần tác động còn lại cho bên thứ ba thông qua bảo hiểm" },
        { en: "The fallback plan, prepared in advance for use when the primary response proves ineffective", vi: "Kế hoạch dự phòng thứ cấp (fallback), chuẩn bị trước để dùng khi ứng phó chính không hiệu quả" },
        { en: "A risk acceptance plan, in which the team records the impact and takes no further action", vi: "Kế hoạch chấp nhận rủi ro, trong đó nhóm ghi nhận tác động và không hành động thêm" },
        { en: "The risk management plan, revised to remove the risk category from further consideration", vi: "Kế hoạch quản lý rủi ro, được sửa để loại nhóm rủi ro đó khỏi các xem xét tiếp theo" }
      ],
      a: 1,
      exp: "Đáp án đúng: kế hoạch fallback là phương án chuẩn bị sẵn để dùng khi ứng phó chính (ở đây là ứng phó dự phòng đã chạy) không hiệu quả. Chuyển giao qua bảo hiểm là chiến lược khác, không chắc đã được lên kế hoạch và không phải bước kế tiếp hợp lý. Chấp nhận rủi ro khi nó vẫn đang ảnh hưởng là bỏ cuộc quá sớm. Sửa kế hoạch quản lý rủi ro để loại nhóm rủi ro không xử lý được tác động hiện tại."
    },
    {
      id: "R106", domain: "business", area: "risk", topic: "Đo lường hiệu năng kỹ thuật (TPM)",
      q: {
        en: "A hardware project set a target that the prototype must weigh no more than 2.5 kilograms. Successive builds weigh 2.9 kilograms and rising. Which monitoring technique compares technical results with targets to give early warning of a threat?",
        vi: "Một dự án phần cứng đặt mục tiêu nguyên mẫu nặng không quá 2,5 kg. Các bản dựng liên tiếp nặng 2,9 kg và đang tăng. Kỹ thuật giám sát nào so sánh kết quả kỹ thuật với mục tiêu để cảnh báo sớm một mối đe dọa?"
      },
      opts: [
        { en: "Earned value analysis, which measures the cost and schedule performance against the baseline", vi: "Phân tích giá trị thu được, đo hiệu suất chi phí và tiến độ so với đường cơ sở" },
        { en: "Reserve analysis, which compares the contingency remaining with the amount of risk remaining", vi: "Phân tích dự phòng, so sánh dự phòng còn lại với mức rủi ro còn lại" },
        { en: "Technical performance measurement, which compares technical results with targets to warn early", vi: "Đo lường hiệu năng kỹ thuật, so sánh kết quả kỹ thuật với mục tiêu để cảnh báo sớm" },
        { en: "Variance analysis of spending, which shows only the cumulative spending trend of the project", vi: "Phân tích chênh lệch chi tiêu, chỉ cho thấy xu hướng chi tiêu lũy kế của dự án" }
      ],
      a: 2,
      exp: "Đáp án đúng: đo lường hiệu năng kỹ thuật (technical performance measurement) so sánh thành tựu kỹ thuật (như trọng lượng) với mục tiêu đã định, cảnh báo sớm khi lệch. Phân tích giá trị thu được đo chi phí và tiến độ, không đo thông số kỹ thuật. Phân tích dự phòng so dự phòng với rủi ro còn lại. Phân tích chênh lệch chi tiêu chỉ nói về tiền, không nói về mục tiêu kỹ thuật."
    },
    {
      id: "R107", domain: "business", area: "risk", topic: "Spike giảm rủi ro kỹ thuật",
      q: {
        en: "An agile team must integrate an unfamiliar machine-learning library, and nobody knows whether it can meet the performance target. What is the BEST way to reduce this uncertainty?",
        vi: "Một nhóm agile phải tích hợp thư viện học máy xa lạ, và không ai biết nó có đạt được mục tiêu hiệu năng hay không. Cách tốt nhất để giảm bất định này là gì?"
      },
      opts: [
        { en: "Commit the full feature in the next sprint and handle any difficulty in the retrospective after it", vi: "Cam kết toàn bộ tính năng trong sprint kế tiếp và xử lý khó khăn ở buổi retrospective sau đó" },
        { en: "Ask the architect to write the integration design and have the team follow it without testing", vi: "Nhờ kiến trúc sư viết thiết kế tích hợp và để nhóm làm theo mà không thử nghiệm" },
        { en: "Add a flat 30 percent buffer to the estimate for the feature so that the uncertainty is covered", vi: "Thêm khoản đệm cố định 30 phần trăm vào ước tính tính năng để bao phủ bất định" },
        { en: "Run a time-boxed spike to test feasibility and performance, then refine the plan with the results", vi: "Chạy một spike giới hạn thời gian để thử khả thi và hiệu năng, rồi tinh chỉnh kế hoạch theo kết quả" }
      ],
      a: 3,
      exp: "Đáp án đúng: spike là thử nghiệm giới hạn thời gian để học và giảm bất định kỹ thuật trước khi cam kết toàn bộ, rồi dùng kết quả để cập nhật kế hoạch. Cam kết trọn tính năng rồi bàn ở retrospective là chờ rủi ro xảy ra. Thiết kế không thử nghiệm chỉ là giả định chưa kiểm chứng. Đệm 30 phần trăm cố định là con số tùy tiện, không làm giảm bất định mà chỉ che nó."
    },
    {
      id: "R108", domain: "business", area: "risk", topic: "Rủi ro tổng thể của dự án",
      q: {
        en: "A sponsor asks about the overall project risk, not individual risks. Which description of overall project risk is correct?",
        vi: "Nhà tài trợ hỏi về rủi ro tổng thể của dự án, không phải từng rủi ro riêng lẻ. Mô tả nào về rủi ro tổng thể của dự án là đúng?"
      },
      opts: [
        { en: "The sum of the scores of all the individual risks listed in the project's risk register", vi: "Tổng điểm của tất cả rủi ro riêng lẻ được liệt kê trong sổ đăng ký rủi ro của dự án" },
        { en: "The highest-scoring individual risk, since that one threat defines the exposure of the project", vi: "Rủi ro riêng lẻ có điểm cao nhất, vì một mối đe dọa đó quyết định mức phơi nhiễm của dự án" },
        { en: "The effect of uncertainty on the project as a whole, from all sources including individual risks", vi: "Tác động của bất định lên toàn dự án, từ mọi nguồn gồm cả các rủi ro riêng lẻ" },
        { en: "The risk of the project as measured only by the amount of contingency set aside for it", vi: "Rủi ro của dự án chỉ đo bằng lượng dự phòng đã để dành cho nó" }
      ],
      a: 2,
      exp: "Đáp án đúng: rủi ro tổng thể (overall project risk) là tác động của bất định lên toàn dự án từ mọi nguồn, gồm cả các rủi ro riêng lẻ và các nguồn khác. Cộng điểm các rủi ro riêng lẻ bỏ qua tương tác và các nguồn bất định không nằm trong sổ. Chỉ lấy rủi ro cao nhất cũng bỏ qua tác động tích lũy. Đo bằng lượng dự phòng là nhầm công cụ ứng phó với bản thân mức phơi nhiễm."
    },
    {
      id: "B16", domain: "business", area: "risk", topic: "Rủi ro tỷ giá",
      q: {
        en: "A project imports equipment priced in a foreign currency, with payment due in nine months. A sharp rise in the exchange rate would push the cost beyond the budget. What is an appropriate response?",
        vi: "Một dự án nhập thiết bị định giá bằng ngoại tệ, thanh toán sau chín tháng. Nếu tỷ giá tăng mạnh, chi phí sẽ vượt ngân sách. Phản ứng nào là phù hợp?"
      },
      opts: [
        { en: "Assess the exposure and consider hedging or a contract priced in the project's local currency", vi: "Đánh giá mức phơi nhiễm và cân nhắc phòng ngừa tỷ giá hoặc hợp đồng định giá bằng nội tệ của dự án" },
        { en: "Ignore the exchange rate, because it is outside the control of the project and cannot be managed", vi: "Bỏ qua tỷ giá vì nằm ngoài tầm kiểm soát của dự án và không thể quản lý" },
        { en: "Increase the price charged to the customer now, whether or not the currency has actually moved", vi: "Tăng giá bán cho khách hàng ngay bây giờ, dù tỷ giá có thực sự biến động hay không" },
        { en: "Pay the supplier in full now from the contingency reserve, even if the contract does not require it", vi: "Trả đủ cho nhà cung cấp ngay từ dự phòng dù hợp đồng không yêu cầu" }
      ],
      a: 0,
      exp: "Đáp án đúng: rủi ro tỷ giá là rủi ro từ môi trường bên ngoài nhưng vẫn quản lý được: đánh giá phơi nhiễm rồi cân nhắc phòng ngừa (hedging) hoặc hợp đồng bằng nội tệ. Bỏ qua vì ngoài tầm kiểm soát là bị động, trái nguyên tắc chủ động ứng phó. Tăng giá bán trước khi có biến động không có cơ sở và ảnh hưởng quan hệ khách hàng. Trả trước từ dự phòng vi phạm điều khoản thanh toán và dùng sai mục đích dự phòng."
    },
    {
      id: "B17", domain: "business", area: "risk", topic: "Khẩu vị rủi ro của tổ chức",
      q: {
        en: "Your organisation states a low risk appetite for regulatory breaches but a high appetite for technical experimentation. You are planning responses to a risk of a personal data breach. How should this influence your approach?",
        vi: "Tổ chức của anh/chị tuyên bố khẩu vị rủi ro thấp với vi phạm quy định nhưng cao với thử nghiệm kỹ thuật. Anh/chị đang lập ứng phó cho rủi ro rò rỉ dữ liệu cá nhân. Điều này nên ảnh hưởng đến cách tiếp cận ra sao?"
      },
      opts: [
        { en: "Accept the breach risk, since technical experimentation is encouraged by the organisation's policy", vi: "Chấp nhận rủi ro rò rỉ, vì chính sách của tổ chức khuyến khích thử nghiệm kỹ thuật" },
        { en: "Apply the same level of response to every risk so that the team can avoid any inconsistency", vi: "Áp dụng cùng một mức ứng phó cho mọi rủi ro để nhóm tránh mọi sự thiếu nhất quán" },
        { en: "Leave the choice of response to each team member according to their own personal risk attitude", vi: "Để mỗi thành viên tự chọn ứng phó theo thái độ rủi ro cá nhân của mình" },
        { en: "Select strong avoidance or mitigation for the breach risk, in line with the stated low appetite", vi: "Chọn né tránh hoặc giảm thiểu mạnh tay cho rủi ro rò rỉ, phù hợp với khẩu vị thấp đã nêu" }
      ],
      a: 3,
      exp: "Đáp án đúng: ứng phó phải phù hợp khẩu vị rủi ro (risk appetite) của tổ chức; với vi phạm quy định mà khẩu vị thấp thì cần né tránh hoặc giảm thiểu mạnh. Chấp nhận rủi ro rò rỉ nhầm lẫn khẩu vị thử nghiệm kỹ thuật với khẩu vị tuân thủ. Áp mức ứng phó như nhau cho mọi rủi ro bỏ qua việc khẩu vị khác nhau theo loại rủi ro. Để mỗi người tự chọn theo thái độ cá nhân làm quyết định thiếu nhất quán với chính sách."
    },
    {
      id: "P56", domain: "process", area: "quality", topic: "Trách nhiệm chất lượng dưới áp lực",
      q: {
        en: "During a sprint, a developer skips peer review on his code because the team is behind schedule. Two defects from his earlier unreviewed work have already reached the test environment. You are the project manager of this agile team. What is the BEST response?",
        vi: "Trong một sprint, một lập trình viên bỏ qua bước peer review mã của mình vì nhóm đang chậm tiến độ. Hai lỗi từ phần việc chưa review trước đó đã lọt sang môi trường kiểm thử. Anh/chị là PM của nhóm agile này. Phản ứng tốt nhất là gì?"
      },
      opts: [
        { en: "Require the Scrum Master to personally review all of his code from now on until the project ends.", vi: "Yêu cầu Scrum Master tự tay review toàn bộ mã của anh ta từ nay cho đến hết dự án." },
        { en: "Point out in the next stand-up that skipping reviews violates the team working agreement he accepted when he joined.", vi: "Chỉ ra trong buổi stand-up tới rằng bỏ qua review là vi phạm thỏa thuận làm việc nhóm mà anh ta đã chấp nhận khi vào nhóm." },
        { en: "Talk with him about the pressure he feels, restate the quality commitment, and let the team plan review time.", vi: "Trao đổi về áp lực anh ta đang chịu, nhắc lại cam kết chất lượng và để nhóm tự bố trí thời gian cho review." },
        { en: "Suspend the peer review rule for the rest of the sprint so the team can recover the lost time.", vi: "Tạm dừng quy tắc peer review đến hết sprint để nhóm lấy lại thời gian đã mất." }
      ],
      a: 2,
      exp: "Đáp án đúng: trao đổi để hiểu áp lực, nhắc lại cam kết chất lượng chung và để nhóm tự sắp xếp thời gian cho review là cách xử lý nguyên nhân gốc, đồng thời giữ tinh thần nhóm tự tổ chức. Bắt Scrum Master review mọi thứ là kiểm soát từ bên ngoài, tạo nút thắt và không xây dựng trách nhiệm cá nhân. Nhắc nhở công khai trước cả nhóm dễ gây xấu hổ và làm mất niềm tin. Tạm dừng review chỉ đẩy nợ chất lượng sang giai đoạn sau và làm lỗi lọt nhiều hơn."
    },
    {
      id: "P57", domain: "people", area: "quality", topic: "Đổ lỗi giữa kiểm thử và phát triển",
      q: {
        en: "In a hybrid project, the testers say developers deliver untestable builds, while developers say testers raise trivial defects to look productive. Defect leakage to UAT is rising and the two groups barely talk. What should the project manager do FIRST?",
        vi: "Trong một dự án lai (hybrid), nhóm kiểm thử nói lập trình viên giao bản build không thể kiểm thử, còn lập trình viên cho rằng tester báo lỗi vặt để tỏ ra làm việc. Tỷ lệ lỗi lọt sang UAT tăng và hai nhóm gần như không nói chuyện. PM nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Facilitate a joint session where both groups analyse recent escaped defects and agree on shared quality practices.", vi: "Điều phối một buổi làm việc chung để hai nhóm phân tích các lỗi lọt gần đây và thống nhất thực hành chất lượng chung." },
        { en: "Assign each group its own separate defect-count target so that accountability for escaped defects is clearly divided.", vi: "Giao mỗi nhóm một chỉ tiêu số lỗi riêng để phân chia rõ trách nhiệm đối với các lỗi lọt." },
        { en: "Move the testers under the development lead so that both groups report to one person who owns quality.", vi: "Chuyển nhóm kiểm thử sang trực thuộc trưởng nhóm phát triển để cả hai nhóm báo cáo cho một người chịu trách nhiệm chất lượng." },
        { en: "Ask the quality department to audit both groups and report which one is responsible for the leaked defects.", vi: "Nhờ bộ phận chất lượng kiểm toán cả hai nhóm và báo cáo nhóm nào chịu trách nhiệm về các lỗi bị lọt." }
      ],
      a: 0,
      exp: "Đáp án đúng: buổi làm việc chung dựa trên các lỗi thực tế giúp hai nhóm cùng hiểu nguyên nhân, xây dựng niềm tin và thống nhất cách làm, đúng tinh thần hợp tác. Chỉ tiêu riêng cho từng nhóm củng cố tư duy chia phe và khuyến khích đổ lỗi. Đổi cơ cấu báo cáo là thay đổi lớn, không giải quyết vấn đề giao tiếp. Kiểm toán để tìm ra bên có lỗi chỉ làm căng thẳng hơn thay vì giải quyết vấn đề chung."
    },
    {
      id: "P58", domain: "process", area: "quality", topic: "Áp lực cắt giảm kiểm thử",
      q: {
        en: "On an agile product, the sponsor asks you to cut the final regression testing before release by half so the product can launch ahead of a competitor. The test lead warns that this raises the risk of critical defects in production. How should you respond?",
        vi: "Với một sản phẩm agile, nhà tài trợ yêu cầu cắt một nửa thời gian kiểm thử hồi quy cuối cùng trước phát hành để ra mắt trước đối thủ. Trưởng nhóm kiểm thử cảnh báo điều này làm tăng rủi ro lỗi nghiêm trọng trên production. Anh/chị nên phản ứng thế nào?"
      },
      opts: [
        { en: "Agree to the cut because the sponsor owns the business case, and simply record the decision in the issue log.", vi: "Đồng ý cắt vì nhà tài trợ làm chủ business case, và chỉ ghi nhận quyết định vào sổ vấn đề." },
        { en: "Refuse the request outright, explaining that only the quality department may ever change the quality management plan.", vi: "Từ chối thẳng, giải thích rằng chỉ bộ phận chất lượng mới được thay đổi kế hoạch quản lý chất lượng." },
        { en: "Ask the test lead to compress testing quietly by skipping lower-priority test cases without informing the stakeholders.", vi: "Yêu cầu trưởng nhóm kiểm thử lặng lẽ rút gọn bằng cách bỏ các ca kiểm thử ưu tiên thấp mà không báo các bên liên quan." },
        { en: "Show the sponsor the risk data and alternatives, such as risk-based testing, and route the decision through change control.", vi: "Trình bày cho nhà tài trợ dữ liệu rủi ro và các phương án như kiểm thử theo rủi ro, rồi đưa quyết định qua kiểm soát thay đổi." }
      ],
      a: 3,
      exp: "Đáp án đúng: PM cần phân tích tác động, đưa dữ liệu và phương án thay thế (ví dụ kiểm thử theo rủi ro) để nhà tài trợ ra quyết định có thông tin, và xử lý qua kiểm soát thay đổi. Chỉ đồng ý và ghi sổ là thiếu phân tích và bỏ qua rủi ro đã được cảnh báo. Từ chối thẳng, đẩy cho bộ phận chất lượng, là thiếu hợp tác với nhà tài trợ. Lén bỏ ca kiểm thử là thiếu minh bạch, vi phạm đạo đức và che giấu rủi ro."
    },
    {
      id: "P59", domain: "people", area: "quality", topic: "Văn hóa không đổ lỗi về lỗi",
      q: {
        en: "A developer privately fixed a serious defect in an already accepted story and did not log it because he feared being blamed. A teammate noticed and told you. Your agile team has struggled with a blame culture. What is the BEST action?",
        vi: "Một lập trình viên âm thầm sửa lỗi nghiêm trọng trong một story đã được chấp nhận và không ghi nhận vì sợ bị đổ lỗi. Một đồng đội phát hiện và báo cho anh/chị. Nhóm agile của anh/chị từng có văn hóa đổ lỗi. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Issue a formal written warning to the developer so that everyone understands hiding defects is never acceptable.", vi: "Gửi cảnh cáo chính thức bằng văn bản cho lập trình viên để mọi người hiểu rằng giấu lỗi là không bao giờ chấp nhận được." },
        { en: "Acknowledge the fix, log the defect, and use it to reinforce blameless learning about how defects escape.", vi: "Ghi nhận việc sửa lỗi, ghi lỗi vào hệ thống và dùng nó để củng cố việc học hỏi không đổ lỗi về cách lỗi bị lọt." },
        { en: "Ignore the incident since the defect is already fixed and raising it again would only harm team morale.", vi: "Bỏ qua sự việc vì lỗi đã được sửa và nhắc lại chỉ làm giảm tinh thần của nhóm." },
        { en: "Ask the team to define stricter defect-reporting rules and impose penalties on anyone who skips logging in future.", vi: "Yêu cầu nhóm đặt quy tắc báo lỗi chặt hơn và phạt bất kỳ ai bỏ qua việc ghi nhận trong tương lai." }
      ],
      a: 1,
      exp: "Đáp án đúng: một môi trường an toàn về tâm lý (psychological safety) cần coi lỗi là cơ hội học hỏi; ghi nhận việc sửa, ghi lỗi lại và phân tích nguyên nhân giúp nhóm cải tiến. Cảnh cáo chính thức củng cố nỗi sợ và khiến người khác càng giấu lỗi. Bỏ qua khiến lỗi không được ghi nhận và nhóm mất cơ hội học. Đặt hình phạt chặt hơn làm văn hóa đổ lỗi nặng thêm thay vì khuyến khích minh bạch."
    },
    {
      id: "P60", domain: "process", area: "quality", topic: "Phản hồi UAT mơ hồ",
      q: {
        en: "During UAT of a predictive project, the customer's representatives keep saying the screens are 'not good enough' without referring to any requirement. Testers are logging dozens of subjective defects and the schedule is slipping. What should the project manager do?",
        vi: "Trong UAT của một dự án dự đoán (predictive), đại diện khách hàng liên tục nói các màn hình 'chưa đủ tốt' mà không dẫn chiếu yêu cầu nào. Tester ghi hàng chục lỗi mang tính chủ quan và tiến độ bị trễ. PM nên làm gì?"
      },
      opts: [
        { en: "Reject all subjective defects and tell the customer that only items traceable to signed requirements will be considered for fixing.", vi: "Bác bỏ mọi lỗi chủ quan và báo khách hàng rằng chỉ xét sửa các mục truy vết được tới yêu cầu đã ký." },
        { en: "Hold a workshop with the customer to turn the feedback into measurable acceptance criteria and define what a defect is.", vi: "Tổ chức workshop với khách hàng để chuyển phản hồi thành tiêu chí nghiệm thu đo được và xác định thế nào là lỗi." },
        { en: "Extend UAT by two weeks and let the testers log every comment as a defect to keep the customer happy.", vi: "Kéo dài UAT hai tuần và để tester ghi mọi nhận xét thành lỗi nhằm làm khách hàng hài lòng." },
        { en: "Ask the sponsor to tell the customer's representatives to stop commenting until the formal acceptance meeting.", vi: "Nhờ nhà tài trợ bảo đại diện khách hàng ngừng góp ý cho đến buổi nghiệm thu chính thức." }
      ],
      a: 1,
      exp: "Đáp án đúng: kỳ vọng chất lượng mơ hồ cần được làm rõ cùng khách hàng, chuyển thành tiêu chí đo được và thống nhất định nghĩa lỗi; đây cũng là cơ hội phát hiện yêu cầu còn thiếu. Bác bỏ toàn bộ phản hồi chủ quan là cứng nhắc, làm tổn hại quan hệ và có thể bỏ sót nhu cầu thật. Kéo dài UAT và ghi mọi thứ thành lỗi không giải quyết nguyên nhân và làm phình phạm vi. Nhờ nhà tài trợ bịt miệng khách hàng là leo thang không cần thiết và thiếu hợp tác."
    },
    {
      id: "P61", domain: "people", area: "quality", topic: "Kháng cự quy trình đánh giá chất lượng",
      q: {
        en: "Your organisation introduces a mandatory quality audit with new checklists, and your hybrid team complains it is bureaucratic and slows delivery. Several members have started ticking checklists without really checking. What is the BEST approach?",
        vi: "Tổ chức áp dụng bắt buộc một đợt kiểm toán chất lượng với bảng kiểm mới, và nhóm hybrid của anh/chị phàn nàn là quan liêu, làm chậm giao hàng. Một số thành viên bắt đầu đánh dấu bảng kiểm mà không thực sự kiểm tra. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Tell the team the audit is a corporate requirement and warn them that falsified checklists will be reported upward.", vi: "Nói với nhóm rằng kiểm toán là yêu cầu của công ty và cảnh báo rằng bảng kiểm làm giả sẽ bị báo cáo lên trên." },
        { en: "Remove the checklist items that the team finds slowest, so the audit becomes lighter and the complaints stop.", vi: "Bỏ các mục bảng kiểm mà nhóm thấy chậm nhất để kiểm toán nhẹ hơn và những phàn nàn chấm dứt." },
        { en: "Ask the quality department to assign an auditor to sit with the team and complete the checklists for them.", vi: "Nhờ bộ phận chất lượng cử một kiểm toán viên ngồi cùng nhóm và điền bảng kiểm thay họ." },
        { en: "Explain why the audit matters, involve the team in tailoring the checklists, and review early results together.", vi: "Giải thích vì sao kiểm toán quan trọng, cho nhóm tham gia điều chỉnh bảng kiểm và cùng xem xét các kết quả đầu tiên." }
      ],
      a: 3,
      exp: "Đáp án đúng: giải thích mục đích, cho nhóm tham gia điều chỉnh (tailor) bảng kiểm và cùng rà soát kết quả giúp nhóm làm chủ quy trình và giảm kháng cự. Chỉ viện dẫn yêu cầu công ty và đe dọa khiến việc tuân thủ mang tính hình thức. Tự ý bỏ các mục chậm nhất có thể làm mất kiểm soát cần thiết và vi phạm yêu cầu của tổ chức. Để kiểm toán viên điền thay nhóm làm mất ý nghĩa tự đảm bảo chất lượng của nhóm."
    },
    {
      id: "R109", domain: "process", area: "quality", topic: "Biểu đồ xương cá",
      q: {
        en: "An agile web team keeps seeing the same type of checkout failure after every release. Several theories exist, from unclear stories to environment differences, and the team wants to structure its investigation of possible causes. Which tool is MOST appropriate?",
        vi: "Một nhóm web agile liên tục gặp cùng một loại lỗi thanh toán sau mỗi lần phát hành. Có nhiều giả thuyết, từ story chưa rõ đến khác biệt môi trường, và nhóm muốn cấu trúc việc điều tra các nguyên nhân có thể. Công cụ nào phù hợp NHẤT?"
      },
      opts: [
        { en: "A cause-and-effect (fishbone) diagram that groups the possible causes by category for further analysis", vi: "Biểu đồ nhân quả (xương cá) nhóm các nguyên nhân có thể theo từng loại để phân tích tiếp" },
        { en: "A control chart that shows whether the number of failures stays between upper and lower control limits", vi: "Biểu đồ kiểm soát cho thấy số lỗi có nằm giữa giới hạn kiểm soát trên và dưới hay không" },
        { en: "A scatter diagram that plots test duration against the number of checkout failures seen per release", vi: "Biểu đồ phân tán vẽ thời lượng kiểm thử theo số lỗi thanh toán ghi nhận ở mỗi lần phát hành" },
        { en: "A Pareto chart that ranks the failure types from largest to smallest with a cumulative percentage line", vi: "Biểu đồ Pareto xếp hạng các loại lỗi từ lớn đến nhỏ kèm đường phần trăm lũy kế" }
      ],
      a: 0,
      exp: "Đáp án đúng: biểu đồ xương cá (Ishikawa) dùng để lập cấu trúc các nguyên nhân tiềm ẩn của một vấn đề và nhóm chúng theo danh mục như con người, quy trình, môi trường. Biểu đồ kiểm soát theo dõi độ biến thiên của quy trình theo thời gian, không tìm nguyên nhân. Biểu đồ phân tán kiểm tra mối quan hệ giữa hai biến, không liệt kê các giả thuyết. Biểu đồ Pareto xếp hạng nhóm lỗi, hữu ích sau khi đã có dữ liệu phân loại."
    },
    {
      id: "R110", domain: "process", area: "quality", topic: "Biểu đồ Pareto",
      q: {
        en: "On an agile product, the team logged 120 escaped defects over six months, spread across eight categories. The Product Owner wants the team to spend its limited improvement time where it will remove the most defects. What should the team use?",
        vi: "Với một sản phẩm agile, nhóm ghi nhận 120 lỗi lọt trong sáu tháng, phân bố trên tám nhóm. Product Owner muốn nhóm dùng thời gian cải tiến hạn chế vào nơi loại bỏ được nhiều lỗi nhất. Nhóm nên dùng gì?"
      },
      opts: [
        { en: "A fishbone diagram for every category so that the team documents each possible cause before acting", vi: "Biểu đồ xương cá cho từng nhóm lỗi để nhóm ghi lại mọi nguyên nhân có thể trước khi hành động" },
        { en: "A burndown chart of open defects to show how quickly the total defect count is going down over time", vi: "Biểu đồ burndown của lỗi đang mở để cho thấy tổng số lỗi giảm nhanh đến đâu theo thời gian" },
        { en: "A Pareto chart of defects by category so that the team targets the few categories causing most defects", vi: "Biểu đồ Pareto lỗi theo nhóm để nhóm nhắm vào vài nhóm gây ra phần lớn số lỗi" },
        { en: "A histogram of defect age so that the team fixes the oldest defects before any of the newer ones", vi: "Biểu đồ tần suất tuổi của lỗi để nhóm sửa các lỗi lâu đời nhất trước mọi lỗi mới hơn" }
      ],
      a: 2,
      exp: "Đáp án đúng: biểu đồ Pareto xếp hạng nguyên nhân hoặc nhóm lỗi theo tần suất, cho thấy nguyên lý 80/20, nên giúp tập trung cải tiến vào vài nhóm tác động lớn nhất. Xương cá cho mọi nhóm tốn công, không ưu tiên được. Burndown lỗi chỉ cho thấy tốc độ giảm tổng số, không chỉ ra nên sửa gì. Biểu đồ tuổi lỗi ưu tiên theo thời gian tồn tại chứ không theo mức tác động."
    },
    {
      id: "R111", domain: "process", area: "quality", topic: "Kiểm toán chất lượng",
      q: {
        en: "A project manager schedules an independent review of whether project activities comply with organisational and project quality policies and procedures, aiming to find nonconforming processes and share good practices. What is this activity?",
        vi: "PM lên lịch một đợt rà soát độc lập xem các hoạt động dự án có tuân thủ chính sách và quy trình chất lượng của tổ chức và dự án hay không, nhằm tìm quy trình không phù hợp và chia sẻ thực hành tốt. Đây là hoạt động nào?"
      },
      opts: [
        { en: "Control Quality, which measures deliverable results against the acceptance criteria set for the product", vi: "Kiểm soát chất lượng (Control Quality), đo kết quả sản phẩm bàn giao so với tiêu chí nghiệm thu đã đặt" },
        { en: "Validate Scope, which obtains the customer's formal acceptance of the deliverables that were completed", vi: "Xác nhận phạm vi (Validate Scope), nhận sự chấp nhận chính thức của khách hàng với sản phẩm đã hoàn thành" },
        { en: "Plan Quality Management, which defines which quality standards the project will apply to its work", vi: "Lập kế hoạch quản lý chất lượng, xác định các tiêu chuẩn chất lượng mà dự án sẽ áp dụng" },
        { en: "A quality audit, carried out in Manage Quality, that reviews the compliance of the processes in use", vi: "Kiểm toán chất lượng, thực hiện trong Manage Quality, rà soát sự tuân thủ của các quy trình đang dùng" }
      ],
      a: 3,
      exp: "Đáp án đúng: kiểm toán chất lượng (quality audit) là rà soát có cấu trúc, độc lập, thuộc quy trình Manage Quality, xem quy trình có tuân thủ chính sách hay không và học các thực hành tốt. Control Quality đo kết quả của sản phẩm bàn giao chứ không rà soát quy trình. Validate Scope là khách hàng nghiệm thu chính thức. Plan Quality Management là lập kế hoạch từ đầu, trước khi có hoạt động để kiểm toán."
    },
    {
      id: "R112", domain: "process", area: "quality", topic: "Độ chính xác và độ chụm",
      q: {
        en: "A supplier's measuring tool gives readings that are tightly clustered with very little variation, but they all sit consistently about 3 mm above the true value. How should the readings be described?",
        vi: "Dụng cụ đo của một nhà cung cấp cho các số đọc tập trung rất sát nhau, ít biến thiên, nhưng đều cao hơn giá trị thật khoảng 3 mm một cách nhất quán. Các số đọc này nên được mô tả thế nào?"
      },
      opts: [
        { en: "Accurate but not precise, because the average is close to the true value despite the spread", vi: "Chính xác (accurate) nhưng không chụm (precise), vì giá trị trung bình gần giá trị thật dù có phân tán" },
        { en: "Both accurate and precise, because the readings show a consistent and repeatable pattern each time", vi: "Vừa chính xác vừa chụm, vì các số đọc cho thấy một mô hình nhất quán và lặp lại được mỗi lần" },
        { en: "Precise but not accurate, because the readings are consistent but sit away from the true value", vi: "Chụm nhưng không chính xác, vì các số đọc nhất quán nhưng lệch khỏi giá trị thật" },
        { en: "Neither accurate nor precise, because any systematic offset makes every single reading unreliable", vi: "Không chính xác cũng không chụm, vì độ lệch hệ thống làm mọi số đọc đều không đáng tin" }
      ],
      a: 2,
      exp: "Đáp án đúng: độ chụm (precision) là mức độ các số đọc gần nhau; độ chính xác (accuracy) là mức độ gần giá trị thật. Số đọc sát nhau nhưng lệch hằng số 3 mm là chụm nhưng không chính xác, và có thể hiệu chỉnh (calibrate). Đáp án nói chính xác nhưng không chụm đảo ngược khái niệm. Vừa chính xác vừa chụm sai vì có độ lệch rõ ràng. Không chụm là sai vì độ biến thiên rất nhỏ."
    },
    {
      id: "R113", domain: "process", area: "quality", topic: "Lấy mẫu thống kê",
      q: {
        en: "A project produces 5,000 sealed safety valves, and verifying each one requires a pressure test that destroys the valve. Which approach should the project manager plan for quality inspection?",
        vi: "Một dự án sản xuất 5.000 van an toàn kín, và việc kiểm tra mỗi van cần một thử nghiệm áp suất làm hỏng van. PM nên lập kế hoạch kiểm tra chất lượng theo cách nào?"
      },
      opts: [
        { en: "Test every valve in the lot to guarantee that no defective valve is ever shipped to the customer", vi: "Thử nghiệm mọi van trong lô để bảo đảm không có van lỗi nào được giao cho khách hàng" },
        { en: "Use statistical sampling with a defined sample size and acceptance criteria to infer the quality of the lot", vi: "Dùng lấy mẫu thống kê với cỡ mẫu và tiêu chí chấp nhận xác định để suy ra chất lượng của cả lô" },
        { en: "Test only the first fifty valves produced and assume that the rest will match the quality of those first ones", vi: "Chỉ thử năm mươi van đầu tiên và giả định phần còn lại có chất lượng tương tự" },
        { en: "Skip testing and rely on the raw-material supplier to certify the quality of all the finished valves", vi: "Bỏ qua thử nghiệm và dựa vào nhà cung cấp nguyên liệu chứng nhận chất lượng toàn bộ van thành phẩm" }
      ],
      a: 1,
      exp: "Đáp án đúng: khi kiểm tra phá hủy hoặc quá tốn kém, dùng lấy mẫu thống kê với cỡ mẫu và tiêu chí chấp nhận được thiết kế hợp lý để suy ra chất lượng của lô. Thử nghiệm toàn bộ sẽ phá hủy hết sản phẩm. Chỉ thử các van đầu tiên là mẫu không ngẫu nhiên, không đại diện. Chỉ dựa vào chứng nhận nguyên liệu bỏ qua việc kiểm soát chất lượng thành phẩm."
    },
    {
      id: "R114", domain: "process", area: "quality", topic: "Biểu đồ phân tán",
      q: {
        en: "An agile team suspects that the more story points are packed into a sprint, the more defects escape to production. It wants to examine whether a relationship exists between these two variables using historical sprint data. Which tool fits BEST?",
        vi: "Một nhóm agile nghi ngờ rằng càng nhồi nhiều story point vào sprint thì càng nhiều lỗi lọt lên production. Nhóm muốn kiểm tra xem có mối quan hệ giữa hai biến này không, dùng dữ liệu các sprint trước. Công cụ nào phù hợp NHẤT?"
      },
      opts: [
        { en: "A scatter diagram that plots story points per sprint against escaped defects to show any correlation", vi: "Biểu đồ phân tán vẽ story point mỗi sprint theo số lỗi lọt để cho thấy tương quan nếu có" },
        { en: "A check sheet that tallies how many defects occur in each module during every sprint review meeting", vi: "Bảng kiểm đếm ghi số lỗi xảy ra ở từng module trong mỗi buổi sprint review" },
        { en: "A flowchart that maps each step of the team's delivery process from story creation through release", vi: "Lưu đồ mô tả từng bước trong quy trình giao hàng của nhóm từ tạo story đến phát hành" },
        { en: "A run chart showing how the number of escaped defects changed from sprint to sprint over time", vi: "Biểu đồ chạy (run chart) cho thấy số lỗi lọt thay đổi thế nào từ sprint này sang sprint khác" }
      ],
      a: 0,
      exp: "Đáp án đúng: biểu đồ phân tán (scatter diagram) vẽ hai biến trên hai trục để xem có tương quan hay không, đúng với câu hỏi về mối quan hệ giữa story point và lỗi lọt. Bảng kiểm đếm chỉ ghi tần suất. Lưu đồ mô tả quy trình, không đo quan hệ giữa hai biến. Biểu đồ chạy chỉ cho thấy xu hướng của một biến theo thời gian."
    },
    {
      id: "R115", domain: "process", area: "quality", topic: "Thiết kế thí nghiệm (DOE)",
      q: {
        en: "A manufacturing project must tune three settings, temperature, pressure and curing time, to get the strongest bond in a component. Testing every combination one at a time would take months. Which quality technique is MOST appropriate?",
        vi: "Một dự án sản xuất cần tinh chỉnh ba thông số: nhiệt độ, áp suất và thời gian đóng rắn để có mối liên kết bền nhất trong một linh kiện. Thử từng tổ hợp một sẽ mất nhiều tháng. Kỹ thuật chất lượng nào phù hợp NHẤT?"
      },
      opts: [
        { en: "Benchmarking against competitors' components to copy the settings that they are believed to be using", vi: "Đối sánh với linh kiện của đối thủ để sao chép các thông số mà họ được cho là đang dùng" },
        { en: "Design of experiments, which varies several factors together to find the best combination efficiently", vi: "Thiết kế thí nghiệm (DOE), thay đổi nhiều yếu tố cùng lúc để tìm tổ hợp tốt nhất một cách hiệu quả" },
        { en: "A fishbone diagram to list every cause that could weaken the bond in the finished component", vi: "Biểu đồ xương cá để liệt kê mọi nguyên nhân có thể làm yếu liên kết trong linh kiện thành phẩm" },
        { en: "Statistical sampling of finished components to estimate the average bond strength of each lot", vi: "Lấy mẫu thống kê linh kiện thành phẩm để ước lượng độ bền liên kết trung bình của từng lô" }
      ],
      a: 1,
      exp: "Đáp án đúng: DOE là phương pháp thống kê thay đổi nhiều yếu tố đồng thời theo thiết kế có hệ thống để tìm tổ hợp tối ưu với ít lần thử nhất. Đối sánh chỉ sao chép thông số của người khác, không tối ưu cho điều kiện của mình. Xương cá liệt kê nguyên nhân, không xác định tổ hợp thông số tốt nhất. Lấy mẫu thành phẩm đo kết quả sau khi sản xuất, không giúp chọn thông số."
    },
    {
      id: "R116", domain: "process", area: "quality", topic: "Chỉ số chất lượng đo được",
      q: {
        en: "On an agile project, the Definition of Done says the website must be fast and reliable. The testers say they cannot tell when a story passes this requirement. What should the project manager do to fix this?",
        vi: "Trong một dự án agile, Definition of Done ghi rằng website phải nhanh và ổn định. Tester nói họ không biết khi nào một story đạt yêu cầu này. PM nên làm gì để khắc phục?"
      },
      opts: [
        { en: "Define measurable quality metrics, such as page load under two seconds for 95 percent of requests", vi: "Xác định chỉ số chất lượng đo được, ví dụ trang tải dưới hai giây với 95 phần trăm yêu cầu" },
        { en: "Ask the testers to judge fast and reliable using their own experience and report their personal opinion", vi: "Yêu cầu tester đánh giá nhanh và ổn định theo kinh nghiệm riêng rồi báo cáo ý kiến cá nhân" },
        { en: "Wait until the customer complains about performance, then define the target from the feedback received", vi: "Chờ đến khi khách hàng phàn nàn về hiệu năng rồi mới xác định mục tiêu từ phản hồi nhận được" },
        { en: "Copy the performance targets from another project and apply them without any further consultation", vi: "Sao chép mục tiêu hiệu năng từ dự án khác và áp dụng mà không tham vấn thêm" }
      ],
      a: 0,
      exp: "Đáp án đúng: chỉ số chất lượng (quality metrics) phải có định nghĩa vận hành đo được thì mới kiểm tra và kiểm soát được; đưa vào Definition of Done để mọi người cùng hiểu. Để tester tự đánh giá theo cảm nhận cho kết quả không nhất quán. Chờ khách hàng phàn nàn là bị động và quá muộn. Sao chép mục tiêu của dự án khác mà không tham vấn có thể không phù hợp nhu cầu của dự án này."
    },
    {
      id: "R117", domain: "process", area: "quality", topic: "Chu trình PDCA",
      q: {
        en: "An agile team applies a small change to its deployment checklist, measures whether failed deployments decrease over the next two sprints, and then decides whether to adopt the change permanently. Which approach is the team following?",
        vi: "Một nhóm agile áp dụng một thay đổi nhỏ vào bảng kiểm triển khai, đo xem số lần triển khai lỗi có giảm trong hai sprint tiếp theo không, rồi quyết định có áp dụng lâu dài hay không. Nhóm đang theo cách tiếp cận nào?"
      },
      opts: [
        { en: "Statistical process control, which monitors variation in order to detect unexpected special causes", vi: "Kiểm soát quy trình thống kê, theo dõi độ biến thiên để phát hiện nguyên nhân đặc biệt bất thường" },
        { en: "Cost of quality analysis, which balances the costs of conformance against the costs of nonconformance", vi: "Phân tích chi phí chất lượng, cân đối chi phí phù hợp với chi phí không phù hợp" },
        { en: "Failure mode and effects analysis, which scores potential failures before they occur in operation", vi: "Phân tích dạng lỗi và ảnh hưởng (FMEA), chấm điểm các lỗi tiềm tàng trước khi chúng xảy ra" },
        { en: "The Plan-Do-Check-Act cycle, which tests an improvement in small steps before adopting it widely", vi: "Chu trình Plan-Do-Check-Act (PDCA), thử cải tiến theo bước nhỏ trước khi áp dụng rộng rãi" }
      ],
      a: 3,
      exp: "Đáp án đúng: PDCA gồm lập kế hoạch thay đổi, thực hiện thử, kiểm tra kết quả và hành động (chuẩn hóa hoặc điều chỉnh), là nền tảng của cải tiến liên tục. Kiểm soát quy trình thống kê theo dõi biến thiên của quy trình đang chạy, không phải chu trình thử và áp dụng. Phân tích chi phí chất lượng so sánh các loại chi phí. FMEA đánh giá lỗi tiềm tàng từ trước, không phải thử thay đổi rồi đo kết quả."
    },
    {
      id: "R118", domain: "process", area: "quality", topic: "Tích hợp liên tục",
      q: {
        en: "An agile team wants to catch integration defects as early as possible and avoid a late stabilisation phase before each release. Which practice BEST supports this goal?",
        vi: "Một nhóm agile muốn phát hiện lỗi tích hợp sớm nhất có thể và tránh giai đoạn ổn định hóa muộn trước mỗi lần phát hành. Thực hành nào hỗ trợ mục tiêu này TỐT NHẤT?"
      },
      opts: [
        { en: "Holding a dedicated hardening sprint at the end of the release to fix all accumulated defects at once", vi: "Dành một sprint hardening cuối đợt phát hành để sửa hết các lỗi tích tụ cùng một lúc" },
        { en: "Asking an independent test group to inspect the full product once all of the features are complete", vi: "Nhờ một nhóm kiểm thử độc lập kiểm tra toàn bộ sản phẩm khi tất cả tính năng đã hoàn thành" },
        { en: "Using continuous integration with automated tests that run on every code commit made by the team", vi: "Dùng tích hợp liên tục với các bài kiểm thử tự động chạy trên mỗi lần commit mã của nhóm" },
        { en: "Adding more sign-off gates that every story must pass before it is allowed to move into testing", vi: "Thêm nhiều cổng phê duyệt mà mỗi story phải qua trước khi được chuyển sang kiểm thử" }
      ],
      a: 2,
      exp: "Đáp án đúng: tích hợp liên tục (continuous integration) cùng kiểm thử tự động chạy mỗi lần commit giúp phát hiện lỗi tích hợp ngay khi phát sinh, khi chi phí sửa còn thấp. Sprint hardening cuối kỳ gom lỗi lại và sửa muộn, chính là điều nhóm muốn tránh. Kiểm thử độc lập khi mọi tính năng đã xong là phát hiện quá muộn. Thêm cổng phê duyệt làm chậm luồng công việc nhưng không phát hiện lỗi sớm hơn."
    },
    {
      id: "R119", domain: "process", area: "quality", topic: "Từ kiểm soát chất lượng đến xác nhận phạm vi",
      q: {
        en: "The quality team inspected a completed module in a predictive project and confirmed it meets the quality requirements. According to the PMBOK process flow, what happens to this verified deliverable NEXT?",
        vi: "Nhóm chất lượng đã kiểm tra một module hoàn thành trong dự án dự đoán và xác nhận nó đáp ứng các yêu cầu chất lượng. Theo luồng quy trình PMBOK, sản phẩm đã được kiểm tra này tiếp theo sẽ đi đâu?"
      },
      opts: [
        { en: "It is delivered to operations directly, because quality verification is the same as customer acceptance", vi: "Nó được giao thẳng cho vận hành, vì xác minh chất lượng cũng chính là sự chấp nhận của khách hàng" },
        { en: "It is added to the lessons learned register and the module is then considered formally closed out", vi: "Nó được thêm vào sổ bài học kinh nghiệm và module coi như đã đóng chính thức" },
        { en: "It is returned to the team for another round of inspection to confirm that the first result was valid", vi: "Nó được trả lại nhóm để kiểm tra thêm một vòng nhằm xác nhận kết quả đầu tiên là hợp lệ" },
        { en: "It becomes an input to Validate Scope, where the customer reviews it and formally accepts it", vi: "Nó trở thành đầu vào của Validate Scope, nơi khách hàng xem xét và chấp nhận chính thức" }
      ],
      a: 3,
      exp: "Đáp án đúng: Control Quality tạo ra các sản phẩm bàn giao đã được xác minh (verified deliverables), là đầu vào của Validate Scope để khách hàng nghiệm thu chính thức. Xác minh chất lượng nội bộ không thay thế sự chấp nhận của khách hàng, nên không thể giao thẳng cho vận hành. Ghi bài học kinh nghiệm là hoạt động liên tục, không phải bước kế tiếp của luồng này. Kiểm tra lại vòng nữa không cần thiết khi kết quả đã đạt."
    },
    {
      id: "R120", domain: "business", area: "quality", topic: "Sửa lỗi qua kiểm soát thay đổi",
      q: {
        en: "Inspection of a deliverable in a predictive project finds a defect that requires about 60 hours of rework. The team lead wants to start fixing it immediately. What should the project manager do?",
        vi: "Việc kiểm tra một sản phẩm bàn giao trong dự án dự đoán phát hiện một lỗi cần khoảng 60 giờ làm lại. Trưởng nhóm muốn bắt tay sửa ngay. PM nên làm gì?"
      },
      opts: [
        { en: "Let the team begin the repair at once because fixing defects is already included in the baseline scope", vi: "Cho nhóm bắt đầu sửa ngay vì việc sửa lỗi đã nằm trong phạm vi baseline" },
        { en: "Submit a change request for the defect repair and process it through integrated change control", vi: "Gửi yêu cầu thay đổi cho việc sửa lỗi và xử lý qua kiểm soát thay đổi tích hợp" },
        { en: "Absorb the 60 hours quietly by reducing the time spent on the next planned work package", vi: "Âm thầm hấp thụ 60 giờ bằng cách giảm thời gian dành cho gói công việc theo kế hoạch tiếp theo" },
        { en: "Wait until the end of the project and repair all of the defects together in a single rework phase", vi: "Chờ đến cuối dự án và sửa tất cả các lỗi cùng nhau trong một giai đoạn làm lại duy nhất" }
      ],
      a: 1,
      exp: "Đáp án đúng: sửa lỗi (defect repair) làm thay đổi công việc, ảnh hưởng đến tiến độ và chi phí nên cần yêu cầu thay đổi và được xem xét qua kiểm soát thay đổi tích hợp. Sửa ngay mà không qua quy trình làm baseline mất kiểm soát. Lấy thời gian từ gói công việc khác là che giấu tác động và gây ảnh hưởng dây chuyền. Để lỗi dồn đến cuối dự án làm chi phí sửa tăng và rủi ro lan rộng."
    },
    {
      id: "R121", domain: "process", area: "quality", topic: "Đối sánh (benchmarking)",
      q: {
        en: "An agile team wants to improve its code review process and decides to compare its practices and metrics against those of a respected team in another company, in order to set realistic quality targets. Which technique is it using?",
        vi: "Một nhóm agile muốn cải thiện quy trình review mã và quyết định so sánh thực hành và chỉ số của mình với một nhóm uy tín ở công ty khác để đặt mục tiêu chất lượng thực tế. Nhóm đang dùng kỹ thuật nào?"
      },
      opts: [
        { en: "Design of experiments, which tests combinations of variables to find the best-performing settings", vi: "Thiết kế thí nghiệm, thử các tổ hợp biến để tìm thiết lập hiệu quả nhất" },
        { en: "Cost-benefit analysis, which weighs the cost of each practice against its expected returns to the team", vi: "Phân tích chi phí lợi ích, cân nhắc chi phí của từng thực hành với lợi ích kỳ vọng cho nhóm" },
        { en: "Benchmarking, which compares practices and results with those of other organisations to set targets", vi: "Đối sánh (benchmarking), so sánh thực hành và kết quả với các tổ chức khác để đặt mục tiêu" },
        { en: "Root cause analysis, which traces a recurring problem back to the underlying factors that produce it", vi: "Phân tích nguyên nhân gốc, truy một vấn đề lặp lại về các yếu tố cơ bản tạo ra nó" }
      ],
      a: 2,
      exp: "Đáp án đúng: đối sánh (benchmarking) so sánh thực hành hoặc chỉ số của dự án với các dự án hay tổ chức khác để tìm ý tưởng cải tiến và đặt chuẩn đo. DOE thử nghiệm các tổ hợp biến trong nội bộ, không so sánh với bên ngoài. Phân tích chi phí lợi ích so sánh chi phí với lợi ích của lựa chọn. Phân tích nguyên nhân gốc tìm nguồn gốc của một vấn đề cụ thể, không phải đặt mục tiêu từ chuẩn bên ngoài."
    },
    {
      id: "R122", domain: "process", area: "quality", topic: "Lập bản đồ chuỗi giá trị",
      q: {
        en: "A Kanban team notices that tickets spend most of their lead time waiting in queues between steps, even though the actual working time is short. Which approach would BEST address this?",
        vi: "Một nhóm Kanban nhận thấy các ticket dành phần lớn lead time để chờ trong hàng đợi giữa các bước, dù thời gian làm việc thực tế ngắn. Cách nào giải quyết vấn đề này TỐT NHẤT?"
      },
      opts: [
        { en: "Map the value stream and cut queue waste, for example by limiting work in progress at each step", vi: "Lập bản đồ chuỗi giá trị và cắt lãng phí hàng đợi, ví dụ bằng cách giới hạn công việc đang làm ở mỗi bước" },
        { en: "Add more developers to the team so that each ticket receives working attention sooner during the day", vi: "Thêm lập trình viên vào nhóm để mỗi ticket được xử lý sớm hơn trong ngày" },
        { en: "Add a formal approval gate before each step so that tickets are better prepared when they arrive", vi: "Thêm cổng phê duyệt chính thức trước mỗi bước để ticket được chuẩn bị tốt hơn khi đến" },
        { en: "Lengthen the release cycle so that tickets have more calendar time to travel between the steps", vi: "Kéo dài chu kỳ phát hành để ticket có nhiều thời gian hơn di chuyển giữa các bước" }
      ],
      a: 0,
      exp: "Đáp án đúng: lập bản đồ chuỗi giá trị (value stream mapping) làm lộ ra thời gian chờ là lãng phí, và giới hạn WIP giảm hàng đợi, rút ngắn lead time. Thêm người không xử lý được nguyên nhân là hàng đợi giữa các bước. Thêm cổng phê duyệt tạo thêm điểm chờ. Kéo dài chu kỳ phát hành chỉ che đi vấn đề chứ không giảm thời gian chờ."
    },
    {
      id: "R123", domain: "process", area: "quality", topic: "Kiểm thử chấp nhận trước khi phát triển",
      q: {
        en: "An agile team keeps discovering at the end of each sprint that finished stories do not match what the Product Owner expected. Which practice would BEST prevent this?",
        vi: "Một nhóm agile liên tục phát hiện ở cuối mỗi sprint rằng các story hoàn thành không đúng như Product Owner kỳ vọng. Thực hành nào ngăn chặn điều này TỐT NHẤT?"
      },
      opts: [
        { en: "Agree on concrete acceptance tests with the Product Owner before development of each story starts", vi: "Thống nhất các kiểm thử chấp nhận cụ thể với Product Owner trước khi bắt đầu phát triển mỗi story" },
        { en: "Extend the sprint review so that the Product Owner has more time to inspect each of the finished stories", vi: "Kéo dài sprint review để Product Owner có thêm thời gian kiểm tra từng story đã hoàn thành" },
        { en: "Have testers write the acceptance criteria alone after the story has been coded by the developers", vi: "Để tester tự viết tiêu chí chấp nhận sau khi lập trình viên đã code xong story" },
        { en: "Prepare a detailed requirements specification that the Product Owner signs before the sprint begins", vi: "Soạn bản đặc tả yêu cầu chi tiết để Product Owner ký trước khi sprint bắt đầu" }
      ],
      a: 0,
      exp: "Đáp án đúng: thống nhất kiểm thử chấp nhận cụ thể (kiểu ATDD hoặc BDD) trước khi phát triển giúp cả nhóm và Product Owner hiểu cùng một kết quả mong đợi ngay từ đầu. Kéo dài sprint review chỉ phát hiện sai lệch muộn hơn. Tester viết tiêu chí sau khi code là sai thời điểm và thiếu tham gia của Product Owner. Đặc tả chi tiết ký trước đi ngược nguyên tắc agile về cộng tác và đáp ứng thay đổi."
    },
    {
      id: "R124", domain: "process", area: "quality", topic: "Bảng kiểm đếm (check sheet)",
      q: {
        en: "A support team working in Kanban needs a simple, structured way to record how often each type of problem occurs during daily operations, so that patterns can be analysed later. Which basic quality tool is designed for this?",
        vi: "Một nhóm hỗ trợ làm việc theo Kanban cần một cách đơn giản, có cấu trúc để ghi lại mỗi loại sự cố xảy ra bao nhiêu lần trong vận hành hằng ngày, để phân tích mẫu hình sau này. Công cụ chất lượng cơ bản nào được thiết kế cho việc này?"
      },
      opts: [
        { en: "A control chart that plots each measurement against calculated upper and lower control limits over time", vi: "Biểu đồ kiểm soát vẽ từng phép đo theo giới hạn kiểm soát trên và dưới đã tính theo thời gian" },
        { en: "A fishbone diagram that arranges the possible causes of a problem under several cause categories", vi: "Biểu đồ xương cá sắp xếp các nguyên nhân có thể của một vấn đề theo nhiều nhóm nguyên nhân" },
        { en: "A check sheet that tallies the occurrences of each problem type in real time while the data is gathered", vi: "Bảng kiểm đếm (check sheet) ghi số lần xuất hiện của từng loại sự cố theo thời gian thực khi thu thập dữ liệu" },
        { en: "A scatter diagram that plots two variables against each other to reveal whether a relationship exists", vi: "Biểu đồ phân tán vẽ hai biến theo nhau để cho thấy có tồn tại mối quan hệ hay không" }
      ],
      a: 2,
      exp: "Đáp án đúng: bảng kiểm đếm (check sheet hay tally sheet) là công cụ đơn giản để thu thập dữ liệu về tần suất xuất hiện của từng loại sự việc, làm đầu vào cho phân tích như Pareto. Biểu đồ kiểm soát theo dõi biến thiên quy trình so với giới hạn. Xương cá tìm nguyên nhân chứ không thu thập tần suất. Biểu đồ phân tán xem mối quan hệ giữa hai biến."
    },
    {
      id: "B18", domain: "business", area: "quality", topic: "Chính sách chất lượng tổ chức",
      q: {
        en: "The organisation's quality policy requires an independent code review for every release. The sponsor, pressed for a launch, suggests the project skips it because the project is unique. As project manager, what is the MOST appropriate action?",
        vi: "Chính sách chất lượng của tổ chức yêu cầu review mã độc lập cho mọi bản phát hành. Nhà tài trợ, đang chịu áp lực ra mắt, gợi ý dự án bỏ qua vì dự án là đặc thù. Là PM, hành động phù hợp NHẤT là gì?"
      },
      opts: [
        { en: "Skip the review but document the sponsor's verbal instruction so that responsibility is clearly on record", vi: "Bỏ qua review nhưng ghi lại chỉ đạo miệng của nhà tài trợ để trách nhiệm được ghi nhận rõ ràng" },
        { en: "Explain the policy, assess the risk of skipping the review, and take any deviation through governance approval", vi: "Giải thích chính sách, đánh giá rủi ro khi bỏ review và đưa mọi ngoại lệ qua phê duyệt của quản trị" },
        { en: "Perform the review but tell nobody, so that the launch date is kept without upsetting the sponsor", vi: "Vẫn thực hiện review nhưng không báo ai để giữ ngày ra mắt mà không làm phật lòng nhà tài trợ" },
        { en: "Postpone the launch indefinitely until the quality department personally approves an exception for the project", vi: "Hoãn ra mắt vô thời hạn cho đến khi bộ phận chất lượng đích thân duyệt ngoại lệ cho dự án" }
      ],
      a: 1,
      exp: "Đáp án đúng: chính sách tổ chức là ràng buộc, không phải PM hay nhà tài trợ tự bỏ được; PM giải thích, phân tích rủi ro và đưa ngoại lệ (nếu có) qua cơ chế quản trị phê duyệt. Bỏ qua và chỉ ghi lại chỉ đạo miệng là vi phạm chính sách và đẩy rủi ro. Âm thầm làm review nhưng giấu là thiếu minh bạch, không giải quyết xung đột. Hoãn vô thời hạn là phản ứng quá mức khi chưa phân tích các phương án."
    },
    {
      id: "B19", domain: "process", area: "quality", topic: "Cấp độ và chất lượng",
      q: {
        en: "A company launches a budget edition of its app with fewer features than the premium edition, aimed at price-sensitive customers. A board member says the budget edition is lower quality. How should the project manager respond?",
        vi: "Một công ty ra mắt phiên bản tiết kiệm của ứng dụng với ít tính năng hơn phiên bản cao cấp, nhắm đến khách hàng nhạy cảm về giá. Một thành viên hội đồng nói phiên bản này chất lượng thấp hơn. PM nên phản hồi thế nào?"
      },
      opts: [
        { en: "Agree, since fewer features always means lower quality, and add features until both editions are equal", vi: "Đồng ý, vì ít tính năng luôn nghĩa là chất lượng thấp, và bổ sung tính năng cho đến khi hai bản bằng nhau" },
        { en: "Argue that low grade is acceptable, so the budget edition may contain more defects than the premium one", vi: "Lập luận rằng cấp độ thấp là chấp nhận được, nên bản tiết kiệm được phép có nhiều lỗi hơn bản cao cấp" },
        { en: "Explain that quality is judged only by cost, so the cheaper edition is of higher quality by definition", vi: "Giải thích rằng chất lượng chỉ được đánh giá bằng chi phí, nên bản rẻ hơn mặc nhiên có chất lượng cao hơn" },
        { en: "Explain that fewer features means lower grade, not lower quality, if it meets its stated requirements", vi: "Giải thích rằng ít tính năng nghĩa là cấp độ thấp hơn, không phải chất lượng thấp, nếu đáp ứng yêu cầu đã nêu" }
      ],
      a: 3,
      exp: "Đáp án đúng: cấp độ (grade) là thứ hạng theo đặc tính và tính năng, còn chất lượng (quality) là mức độ đáp ứng yêu cầu đã nêu; cấp độ thấp có thể chấp nhận, chất lượng thấp thì không. Cho rằng ít tính năng luôn là chất lượng thấp là nhầm hai khái niệm. Chấp nhận nhiều lỗi hơn ở bản tiết kiệm là nhầm lẫn ngược lại, vì chất lượng vẫn phải đạt yêu cầu. Chất lượng không được định nghĩa bằng chi phí."
    },
    {
      id: "P62", domain: "process", area: "procurement", topic: "Tranh chấp phạm vi với nhà cung cấp",
      q: {
        en: "A vendor claims that a requested report is out of scope and demands extra payment. Your team believes it is covered by the contract. The vendor's project manager has become defensive and the relationship is deteriorating. What should you do FIRST?",
        vi: "Một nhà cung cấp cho rằng báo cáo được yêu cầu nằm ngoài phạm vi và đòi thanh toán thêm. Nhóm của anh/chị tin rằng nó nằm trong hợp đồng. PM của nhà cung cấp trở nên phòng thủ và quan hệ xấu đi. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Send a formal notice of breach to the vendor and involve the legal department without any informal discussion first", vi: "Gửi thông báo vi phạm chính thức cho nhà cung cấp và mời phòng pháp chế vào mà không thảo luận thân mật trước" },
        { en: "Pay the extra amount to protect the relationship and avoid any delay to the remaining deliveries", vi: "Trả khoản phụ thêm để bảo vệ quan hệ và tránh làm chậm các lần bàn giao còn lại" },
        { en: "Meet the vendor's project manager, review the contract wording together, and seek a mutually acceptable solution", vi: "Gặp PM của nhà cung cấp, cùng xem lại câu chữ hợp đồng và tìm giải pháp đôi bên chấp nhận được" },
        { en: "Instruct the team to stop informal contact with the vendor and use only formal written letters from now on", vi: "Chỉ thị nhóm ngừng liên lạc không chính thức với nhà cung cấp và từ nay chỉ dùng thư chính thức" }
      ],
      a: 2,
      exp: "Đáp án đúng: bước đầu tiên là gặp trực tiếp, cùng đọc lại điều khoản hợp đồng và tìm giải pháp đôi bên cùng chấp nhận; cách này giữ quan hệ và thường giải quyết nhanh. Gửi thông báo vi phạm kèm pháp chế ngay là leo thang khi chưa thương lượng. Trả thêm tiền mà chưa xác minh là nhượng bộ vô điều kiện, có thể tạo tiền lệ xấu. Chỉ giao tiếp bằng thư chính thức làm quan hệ xấu hơn và chậm xử lý."
    },
    {
      id: "P63", domain: "people", area: "procurement", topic: "Nhà thầu và nhân viên nội bộ",
      q: {
        en: "Contract developers on your project eat separately, are left out of planning meetings, and say they feel like second-class members. Employees in turn complain that contractors do not share knowledge. Delivery quality is dropping. What should you do?",
        vi: "Các lập trình viên hợp đồng trong dự án ăn riêng, không được mời họp lập kế hoạch và nói họ cảm thấy như thành viên hạng hai. Nhân viên nội bộ thì phàn nàn nhà thầu không chia sẻ kiến thức. Chất lượng bàn giao giảm. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Keep contractors in a separate sub-team with its own lead to avoid friction with the employees", vi: "Giữ nhà thầu trong một nhóm con riêng có trưởng nhóm riêng để tránh ma sát với nhân viên" },
        { en: "Remind contractors that their agreement defines only the deliverables, not social integration or knowledge sharing", vi: "Nhắc nhà thầu rằng thỏa thuận của họ chỉ quy định sản phẩm bàn giao, không phải hòa nhập hay chia sẻ kiến thức" },
        { en: "Ask the vendor's account manager to replace the contractors with staff who adapt more easily to the team", vi: "Nhờ quản lý tài khoản của nhà cung cấp thay nhà thầu bằng người dễ thích nghi hơn với nhóm" },
        { en: "Include contractors in planning and team activities, set shared working agreements, and promote knowledge sharing", vi: "Đưa nhà thầu vào lập kế hoạch và sinh hoạt nhóm, đặt thỏa thuận làm việc chung và thúc đẩy chia sẻ kiến thức" }
      ],
      a: 3,
      exp: "Đáp án đúng: hòa nhập nhà thầu như thành viên của một nhóm, cùng quy tắc làm việc và chia sẻ kiến thức xử lý được nguyên nhân là cảm giác bị tách biệt. Giữ nhóm riêng củng cố sự chia rẽ. Chỉ viện dẫn thỏa thuận phạm vi hợp đồng bỏ qua thực tế rằng hiệu quả nhóm phụ thuộc vào cộng tác. Thay nhà thầu là phản ứng sớm, tốn kém và không giải quyết gốc vấn đề giữa các bên."
    },
    {
      id: "P64", domain: "process", area: "procurement", topic: "Chuẩn bị đàm phán nhà cung cấp",
      q: {
        en: "You are about to negotiate delivery dates with a key supplier whose component is on the critical path. The supplier has a stronger position because of limited alternatives. What is the BEST preparation?",
        vi: "Anh/chị sắp đàm phán ngày giao hàng với một nhà cung cấp quan trọng có linh kiện nằm trên đường găng. Nhà cung cấp ở thế mạnh hơn vì ít phương án thay thế. Cách chuẩn bị tốt nhất là gì?"
      },
      opts: [
        { en: "Clarify your priorities and fallback options, understand the supplier's interests, and aim for a win-win agreement", vi: "Làm rõ ưu tiên và phương án dự phòng của mình, hiểu lợi ích của nhà cung cấp và hướng đến thỏa thuận đôi bên cùng thắng" },
        { en: "Open with an aggressive demand and threaten to end the relationship so that the supplier concedes early", vi: "Mở đầu bằng yêu sách gay gắt và dọa chấm dứt quan hệ để nhà cung cấp nhượng bộ sớm" },
        { en: "Accept the supplier's first proposal quickly because the supplier holds the stronger bargaining position in this deal", vi: "Chấp nhận ngay đề xuất đầu tiên của nhà cung cấp vì họ nắm vị thế thương lượng mạnh hơn trong thương vụ này" },
        { en: "Delegate the negotiation to a junior team member so that senior sponsors can intervene later if needed", vi: "Giao việc đàm phán cho một thành viên cấp thấp để các nhà tài trợ cấp cao can thiệp sau nếu cần" }
      ],
      a: 0,
      exp: "Đáp án đúng: chuẩn bị đàm phán tốt gồm xác định ưu tiên, phương án thay thế (BATNA), tìm hiểu lợi ích của đối tác và hướng đến thỏa thuận cùng thắng, nhất là với đối tác khó thay thế. Mở đầu bằng đe dọa dễ phá hỏng quan hệ khi mình đang ở thế yếu. Chấp nhận ngay đề xuất đầu tiên là bỏ qua thương lượng. Giao cho người cấp thấp khi đối tác quan trọng thiếu thẩm quyền và thiếu chuẩn bị."
    },
    {
      id: "P65", domain: "business", area: "procurement", topic: "Đạo đức: lộ giá thầu",
      q: {
        en: "During a competitive bid, a team member mentions to a friendly bidder what price another bidder has proposed, saying it is just to help the project get a fair deal. You overhear this. What should you do?",
        vi: "Trong một cuộc đấu thầu cạnh tranh, một thành viên nhóm nói với một nhà thầu quen biết mức giá mà nhà thầu khác đã chào, nói rằng chỉ để dự án có được giá công bằng. Anh/chị tình cờ nghe thấy. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Tell the team member to be more careful in future and take no further action since no contract has been signed yet", vi: "Nhắc thành viên cẩn thận hơn nữa trong tương lai và không làm gì thêm vì chưa có hợp đồng nào được ký" },
        { en: "Stop the practice, report the breach per organisational procedures, and assess whether the bidding remains fair", vi: "Chấm dứt việc này, báo cáo vi phạm theo quy trình tổ chức và đánh giá xem cuộc đấu thầu còn công bằng không" },
        { en: "Share the lowest price with all bidders so that the information held by everyone involved is equal", vi: "Công bố giá thấp nhất cho mọi nhà thầu để thông tin mà mọi bên nắm giữ được bình đẳng" },
        { en: "Cancel the procurement immediately and restart it with a new team without informing the management", vi: "Hủy ngay cuộc mua sắm và làm lại với nhóm mới mà không báo ban quản lý" }
      ],
      a: 1,
      exp: "Đáp án đúng: tiết lộ thông tin giá của nhà thầu khác là vi phạm tính bảo mật và công bằng trong đấu thầu; PM phải chấm dứt, báo cáo theo quy trình và đánh giá tác động đến tính công bằng. Chỉ nhắc nhở nhẹ là bỏ qua vi phạm đạo đức nghiêm trọng. Công bố giá thấp nhất cho mọi nhà thầu tiếp tục làm sai lệch cuộc đấu thầu. Tự hủy và làm lại mà không báo là thiếu minh bạch, bỏ qua thẩm quyền của quản trị."
    },
    {
      id: "P66", domain: "process", area: "procurement", topic: "Hợp đồng agile: chủ sản phẩm can thiệp quá sâu",
      q: {
        en: "In an agile contract, the customer's product owner overrules the vendor team's estimates and tells developers exactly how to build each story. Vendor developers are demotivated and velocity is falling. As the project manager, what should you do?",
        vi: "Trong một hợp đồng agile, chủ sản phẩm của khách hàng gạt bỏ ước tính của nhóm nhà cung cấp và chỉ cho lập trình viên chính xác cách xây từng story. Lập trình viên của nhà cung cấp mất động lực và velocity giảm. Là PM, anh/chị nên làm gì?"
      },
      opts: [
        { en: "Facilitate a working-agreement session on roles, covering who decides what versus how, and build mutual trust", vi: "Điều phối buổi thỏa thuận làm việc về vai trò, nêu rõ ai quyết định cái gì so với làm thế nào, và xây dựng niềm tin" },
        { en: "Escalate to the vendor's executives and request that the product owner be removed from the engagement", vi: "Leo thang lên lãnh đạo nhà cung cấp và yêu cầu loại chủ sản phẩm khỏi dự án" },
        { en: "Let the vendor developers follow the product owner's instructions because the customer pays for all of the work", vi: "Để lập trình viên nhà cung cấp làm theo chỉ dẫn của chủ sản phẩm vì khách hàng trả tiền cho toàn bộ công việc" },
        { en: "Move the vendor team to a separate location so that the product owner has less access to developers", vi: "Chuyển nhóm nhà cung cấp sang địa điểm riêng để chủ sản phẩm có ít tiếp cận lập trình viên hơn" }
      ],
      a: 0,
      exp: "Đáp án đúng: trong agile, chủ sản phẩm quyết định cái gì (what, giá trị, ưu tiên) còn nhóm quyết định làm thế nào (how) và ước tính; thỏa thuận làm việc rõ vai trò và xây dựng niềm tin xử lý đúng nguyên nhân. Leo thang đòi loại chủ sản phẩm là quá sớm và thiếu hợp tác. Chiều theo mọi chỉ dẫn làm nhóm mất tự chủ và hiệu suất tiếp tục giảm. Tách địa điểm làm giảm cộng tác, đi ngược nguyên tắc agile."
    },
    {
      id: "P67", domain: "process", area: "procurement", topic: "Phối hợp với bộ phận mua sắm",
      q: {
        en: "On a hybrid project, your team is frustrated because the central procurement department needs eight weeks to issue contracts, while the plan assumed three. You need external testers by month two. What is the BEST approach?",
        vi: "Trong một dự án hybrid, nhóm của anh/chị bực bội vì bộ phận mua sắm trung tâm cần tám tuần để phát hành hợp đồng, trong khi kế hoạch giả định ba tuần. Anh/chị cần tester bên ngoài vào tháng thứ hai. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Engage a testing company informally and start work now, then regularise the paperwork afterwards", vi: "Thuê một công ty kiểm thử không chính thức và bắt đầu làm ngay, sau đó hợp thức hóa giấy tờ" },
        { en: "Meet procurement early, explain the dependency, agree a realistic lead time, and update the schedule", vi: "Gặp bộ phận mua sắm sớm, giải thích sự phụ thuộc, thống nhất thời gian chờ thực tế và cập nhật tiến độ" },
        { en: "Complain to the sponsor that procurement is causing the delay and ask for the department to be replaced", vi: "Phàn nàn với nhà tài trợ rằng mua sắm gây chậm trễ và đề nghị thay thế bộ phận đó" },
        { en: "Ask team members to hire freelancers through their own accounts so that central procurement is avoided", vi: "Yêu cầu các thành viên thuê freelancer bằng tài khoản riêng để tránh bộ phận mua sắm trung tâm" }
      ],
      a: 1,
      exp: "Đáp án đúng: xây dựng quan hệ cộng tác với bộ phận mua sắm, giải thích mức độ phụ thuộc, thống nhất thời gian thực tế và cập nhật tiến độ là cách chủ động và tuân thủ quy trình. Thuê không chính thức rồi hợp thức hóa sau là vi phạm quy trình mua sắm. Phàn nàn với nhà tài trợ và đòi thay thế bộ phận là leo thang không cần thiết, làm hỏng quan hệ. Thuê freelancer bằng tài khoản cá nhân là lách quy trình và có rủi ro pháp lý."
    },
    {
      id: "R125", domain: "process", area: "procurement", topic: "Phân tích tự làm hay mua",
      q: {
        en: "A team can make a part in-house at a fixed setup cost of 40,000 plus 12 per unit, or buy it at 20 per unit with no setup cost. At what quantity do the two options cost the same?",
        vi: "Một nhóm có thể tự sản xuất một chi tiết với chi phí thiết lập cố định 40.000 cộng 12 mỗi đơn vị, hoặc mua với giá 20 mỗi đơn vị và không có chi phí thiết lập. Ở số lượng nào thì hai phương án có chi phí bằng nhau?"
      },
      opts: [
        { en: "2,000 units", vi: "2.000 đơn vị" },
        { en: "3,333 units", vi: "3.333 đơn vị" },
        { en: "5,000 units", vi: "5.000 đơn vị" },
        { en: "8,000 units", vi: "8.000 đơn vị" }
      ],
      a: 2,
      exp: "Đáp án đúng: tại điểm hòa vốn, 40.000 + 12 x Q = 20 x Q nên 40.000 = 8 x Q, suy ra Q = 5.000 đơn vị. Dưới 5.000 đơn vị thì mua rẻ hơn, trên 5.000 thì tự làm rẻ hơn. 2.000 là kết quả của 40.000 chia 20, quên trừ chi phí biến đổi 12. 3.333 là 40.000 chia 12, quên giá mua. 8.000 không có căn cứ tính toán nào."
    },
    {
      id: "R126", domain: "process", area: "procurement", topic: "Bản mô tả công việc (SOW)",
      q: {
        en: "A project manager is drafting the procurement statement of work (SOW) for a cloud migration service. What should the SOW primarily provide?",
        vi: "PM đang soạn bản mô tả công việc mua sắm (SOW) cho dịch vụ di chuyển lên cloud. SOW chủ yếu cần cung cấp điều gì?"
      },
      opts: [
        { en: "The maximum price the buyer will pay together with the weights used to evaluate each selection criterion", vi: "Mức giá tối đa bên mua sẽ trả cùng trọng số dùng để đánh giá từng tiêu chí lựa chọn" },
        { en: "A shortlist of preferred sellers together with their past performance records and reference customers", vi: "Danh sách rút gọn các nhà cung cấp ưu tiên cùng hồ sơ hiệu suất trước đây và khách hàng tham chiếu" },
        { en: "The legal terms for dispute resolution, penalties and the permitted ways of terminating the contract", vi: "Các điều khoản pháp lý về giải quyết tranh chấp, phạt và những cách được phép chấm dứt hợp đồng" },
        { en: "A clear description of the work, deliverables and standards so sellers can decide whether they can bid", vi: "Mô tả rõ công việc, sản phẩm bàn giao và tiêu chuẩn để nhà cung cấp quyết định có thể dự thầu hay không" }
      ],
      a: 3,
      exp: "Đáp án đúng: SOW mô tả chi tiết công việc cần mua, sản phẩm bàn giao và tiêu chuẩn đủ rõ để nhà cung cấp đánh giá khả năng cung cấp và lập đề xuất. Mức giá tối đa và trọng số đánh giá thuộc tiêu chí lựa chọn hoặc nội bộ bên mua, không công bố trong SOW. Danh sách nhà cung cấp ưu tiên làm mất tính cạnh tranh. Điều khoản pháp lý nằm trong hợp đồng chứ không phải mô tả công việc."
    },
    {
      id: "R127", domain: "process", area: "procurement", topic: "Chọn RFQ",
      q: {
        en: "A team needs 200 standard laptops with a well-defined specification, and price is the main differentiator among qualified suppliers. Which procurement document is MOST appropriate?",
        vi: "Một nhóm cần 200 laptop tiêu chuẩn với đặc tả rõ ràng, và giá là yếu tố phân biệt chính giữa các nhà cung cấp đủ điều kiện. Tài liệu mua sắm nào phù hợp NHẤT?"
      },
      opts: [
        { en: "A request for proposal, because it invites each seller to suggest its own creative technical solution", vi: "Yêu cầu đề xuất (RFP), vì nó mời mỗi nhà cung cấp đề xuất giải pháp kỹ thuật sáng tạo riêng" },
        { en: "A request for information, because the team still needs to learn what the market is able to offer", vi: "Yêu cầu thông tin (RFI), vì nhóm vẫn cần tìm hiểu thị trường có thể cung cấp những gì" },
        { en: "A request for quotation, because the item is standard and sellers mainly need to state their price", vi: "Yêu cầu báo giá (RFQ), vì mặt hàng là tiêu chuẩn và nhà cung cấp chủ yếu chỉ cần nêu giá" },
        { en: "A letter of intent, because it commits the buyer to purchase the laptops from one chosen seller", vi: "Thư ý định, vì nó cam kết bên mua mua laptop từ một nhà cung cấp đã chọn" }
      ],
      a: 2,
      exp: "Đáp án đúng: RFQ dùng cho hàng hóa tiêu chuẩn đã xác định rõ, khi giá là yếu tố so sánh chính. RFP dùng khi cần nhà cung cấp đề xuất giải pháp và đánh giá nhiều tiêu chí, không cần thiết cho hàng tiêu chuẩn. RFI dùng khi còn đang thu thập thông tin thị trường, chưa có đặc tả rõ. Thư ý định không phải là tài liệu để mời báo giá cạnh tranh."
    },
    {
      id: "R128", domain: "process", area: "procurement", topic: "Hội nghị nhà thầu",
      q: {
        en: "Before proposals are due on a large systems contract, several bidders have questions about the requirements. How should the buyer handle this to keep the selection fair?",
        vi: "Trước hạn nộp đề xuất của một hợp đồng hệ thống lớn, nhiều nhà thầu có câu hỏi về các yêu cầu. Bên mua nên xử lý thế nào để giữ lựa chọn công bằng?"
      },
      opts: [
        { en: "Hold a bidder conference or publish all questions and answers to every bidder at the same time", vi: "Tổ chức hội nghị nhà thầu hoặc công bố mọi câu hỏi và trả lời cho tất cả nhà thầu cùng lúc" },
        { en: "Answer each bidder privately so that no competitor can learn anything from another bidder's questions", vi: "Trả lời riêng từng nhà thầu để không đối thủ nào học được gì từ câu hỏi của nhà thầu khác" },
        { en: "Answer only the questions from the bidder who is believed to be the strongest candidate for the work", vi: "Chỉ trả lời câu hỏi của nhà thầu được cho là ứng viên mạnh nhất cho công việc" },
        { en: "Refuse all questions and ask each bidder to make its own assumptions and state them in its proposal", vi: "Từ chối mọi câu hỏi và yêu cầu mỗi nhà thầu tự giả định và nêu trong đề xuất" }
      ],
      a: 0,
      exp: "Đáp án đúng: hội nghị nhà thầu (bidder conference) hoặc công bố đồng thời mọi hỏi đáp cho tất cả bảo đảm mọi nhà thầu có cùng thông tin, giữ sự công bằng. Trả lời riêng từng nhà thầu tạo chênh lệch thông tin. Chỉ trả lời nhà thầu mạnh nhất là thiên vị. Từ chối mọi câu hỏi làm đề xuất kém chất lượng và dễ không so sánh được vì mỗi bên giả định khác nhau."
    },
    {
      id: "R129", domain: "process", area: "procurement", topic: "Tiêu chí đánh giá trước khi nhận hồ sơ",
      q: {
        en: "A project manager reviewing the procurement process notices that the selection committee plans to decide the weights of the evaluation criteria after the proposals arrive. What should be done?",
        vi: "PM rà soát quy trình mua sắm nhận thấy hội đồng lựa chọn dự định quyết định trọng số các tiêu chí đánh giá sau khi nhận đề xuất. Cần làm gì?"
      },
      opts: [
        { en: "Allow it, because seeing the proposals first helps the committee to set realistic weights", vi: "Cho phép, vì xem đề xuất trước giúp hội đồng đặt trọng số thực tế hơn" },
        { en: "Allow it, as long as the weights are approved by the sponsor before the contract is signed", vi: "Cho phép, miễn là trọng số được nhà tài trợ duyệt trước khi ký hợp đồng" },
        { en: "Let each member score privately, then agree on weights that produce the result the members prefer most", vi: "Để mỗi thành viên chấm điểm riêng rồi thống nhất về trọng số cho ra kết quả mà các thành viên ưa thích nhất" },
        { en: "Define and approve the criteria and weights before issuing the request, then apply them consistently", vi: "Xác định và duyệt tiêu chí cùng trọng số trước khi phát hành yêu cầu, rồi áp dụng nhất quán" }
      ],
      a: 3,
      exp: "Đáp án đúng: tiêu chí và trọng số phải được xác định và duyệt trước khi nhận hồ sơ, rồi áp dụng nhất quán để bảo đảm khách quan và công bằng. Đặt trọng số sau khi xem đề xuất cho phép thao túng kết quả. Việc nhà tài trợ duyệt sau cũng không khắc phục được rủi ro thiên vị đã tồn tại. Chọn trọng số theo kết quả ưa thích là đảo ngược quy trình và vi phạm đạo đức."
    },
    {
      id: "R130", domain: "process", area: "procurement", topic: "Ước tính độc lập",
      q: {
        en: "A seller's proposal for a data centre fit-out is 40 percent higher than the team's budget. Before negotiating, what should the project manager use to judge whether the price is reasonable?",
        vi: "Đề xuất của một nhà cung cấp cho việc lắp đặt trung tâm dữ liệu cao hơn 40 phần trăm so với ngân sách của nhóm. Trước khi đàm phán, PM nên dùng gì để đánh giá giá có hợp lý không?"
      },
      opts: [
        { en: "The seller's own cost breakdown, because the seller knows its own costs better than the buyer does", vi: "Bảng phân tích chi phí của chính nhà cung cấp, vì họ hiểu chi phí của mình hơn bên mua" },
        { en: "An independent cost estimate, such as a should-cost estimate prepared by the buyer or an outside expert", vi: "Một ước tính chi phí độc lập, như ước tính should-cost do bên mua hoặc chuyên gia bên ngoài lập" },
        { en: "The average of all the proposal prices received, because the average always reflects a fair market price", vi: "Mức trung bình của mọi giá đề xuất nhận được, vì trung bình luôn phản ánh giá thị trường hợp lý" },
        { en: "The price of the previous contract with this seller, adjusted for inflation over the last twelve months", vi: "Giá của hợp đồng trước với nhà cung cấp này, điều chỉnh theo lạm phát của mười hai tháng qua" }
      ],
      a: 1,
      exp: "Đáp án đúng: ước tính độc lập (independent estimate hay should-cost) cho bên mua một mốc khách quan để so sánh với giá chào và làm cơ sở đàm phán. Dùng bảng chi phí của chính nhà cung cấp là dựa vào thông tin của bên có lợi ích đối lập. Giá trung bình các đề xuất có thể bị lệch bởi giá bất thường. Giá hợp đồng cũ chỉnh theo lạm phát không phản ánh phạm vi và điều kiện của hợp đồng mới."
    },
    {
      id: "R131", domain: "process", area: "procurement", topic: "Điểm giả định toàn phần (PTA)",
      q: {
        en: "A fixed-price-incentive-fee contract has a target cost of 200,000, target fee of 20,000, ceiling price of 250,000, and a cost sharing ratio of 80/20 (buyer/seller). What is the point of total assumption (PTA)?",
        vi: "Một hợp đồng giá cố định cộng thưởng khuyến khích (FPIF) có chi phí mục tiêu 200.000, phí mục tiêu 20.000, giá trần 250.000 và tỷ lệ chia sẻ chi phí 80/20 (bên mua/bên bán). Điểm giả định toàn phần (PTA) là bao nhiêu?"
      },
      opts: [
        { en: "225,000", vi: "225.000" },
        { en: "237,500", vi: "237.500" },
        { en: "250,000", vi: "250.000" },
        { en: "270,000", vi: "270.000" }
      ],
      a: 1,
      exp: "Đáp án đúng: PTA = chi phí mục tiêu + (giá trần - giá mục tiêu) / tỷ lệ của bên mua = 200.000 + (250.000 - 220.000) / 0,8 = 237.500. Từ mức chi phí này trở lên, bên bán gánh toàn bộ phần vượt vì giá đã chạm trần. 225.000 và 270.000 là các số không rút ra từ công thức. 250.000 là giá trần, không phải mức chi phí tại PTA."
    },
    {
      id: "R132", domain: "process", area: "procurement", topic: "Thay đổi hợp đồng bằng lời",
      q: {
        en: "A seller's project manager verbally tells your team member that an extra feature is no problem and will be done at no extra charge. Two weeks later the seller sends an invoice for it. What should have been done?",
        vi: "PM của nhà cung cấp nói miệng với thành viên nhóm anh/chị rằng một tính năng thêm là không vấn đề và sẽ làm miễn phí. Hai tuần sau nhà cung cấp gửi hóa đơn cho tính năng đó. Lẽ ra cần làm gì?"
      },
      opts: [
        { en: "Record the conversation in an email, which is sufficient to modify the terms of the contract", vi: "Ghi lại cuộc trao đổi bằng email, như vậy là đủ để sửa đổi các điều khoản hợp đồng" },
        { en: "Let the team member approve small extras directly to avoid delaying the seller's remaining work", vi: "Để thành viên nhóm trực tiếp duyệt các phần thêm nhỏ nhằm tránh làm chậm công việc còn lại của nhà cung cấp" },
        { en: "Ignore the conversation and rely on the original contract to settle any later claim from the seller", vi: "Bỏ qua cuộc trao đổi và dựa vào hợp đồng gốc để giải quyết mọi khiếu nại sau này của nhà cung cấp" },
        { en: "Follow the contract change control system, with a written approved change before any work begins", vi: "Tuân theo hệ thống kiểm soát thay đổi hợp đồng, với thay đổi bằng văn bản được duyệt trước khi bắt đầu công việc" }
      ],
      a: 3,
      exp: "Đáp án đúng: mọi thay đổi hợp đồng phải qua hệ thống kiểm soát thay đổi hợp đồng, có văn bản được người có thẩm quyền duyệt trước khi làm. Thỏa thuận miệng hoặc trao đổi email tự phát không đủ hiệu lực sửa hợp đồng. Cho thành viên nhóm tự duyệt phần thêm nhỏ vượt thẩm quyền và mất kiểm soát. Phớt lờ cuộc trao đổi là bị động, vì nhà cung cấp vẫn có thể làm và đòi tiền, gây tranh chấp."
    },
    {
      id: "R133", domain: "process", area: "procurement", topic: "Rà soát hiệu suất nhà cung cấp",
      q: {
        en: "Midway through a hybrid contract where a vendor delivers software in two-week increments, the buyer wants to verify that the vendor is meeting scope, quality, cost and schedule requirements. Which approach is MOST appropriate?",
        vi: "Giữa chừng một hợp đồng hybrid trong đó nhà cung cấp giao phần mềm theo các increment hai tuần, bên mua muốn xác minh nhà cung cấp đáp ứng yêu cầu về phạm vi, chất lượng, chi phí và tiến độ. Cách nào phù hợp NHẤT?"
      },
      opts: [
        { en: "Conduct regular performance reviews and inspections, comparing the seller's reports against contract requirements", vi: "Thực hiện rà soát hiệu suất và kiểm tra định kỳ, so sánh báo cáo của nhà cung cấp với yêu cầu hợp đồng" },
        { en: "Wait for the seller's final delivery and then compare the finished result with the contract requirements", vi: "Chờ lần giao cuối cùng của nhà cung cấp rồi so sánh kết quả hoàn thiện với yêu cầu hợp đồng" },
        { en: "Ask the seller to certify its own compliance in writing each month and accept the certification as given", vi: "Yêu cầu nhà cung cấp tự chứng nhận tuân thủ bằng văn bản mỗi tháng và chấp nhận chứng nhận đó" },
        { en: "Replace the seller's project manager and require a new recovery plan, since mid-contract reviews are too intrusive", vi: "Thay PM của nhà cung cấp và yêu cầu kế hoạch khắc phục mới, vì rà soát giữa chừng là quá can thiệp" }
      ],
      a: 0,
      exp: "Đáp án đúng: trong quản lý hợp đồng (Control Procurements), bên mua rà soát hiệu suất, kiểm tra và kiểm toán định kỳ, đối chiếu báo cáo với yêu cầu hợp đồng để phát hiện sai lệch sớm. Chờ giao cuối cùng thì phát hiện vấn đề quá muộn. Nhà cung cấp tự chứng nhận không phải kiểm chứng độc lập. Thay PM của nhà cung cấp khi chưa có bằng chứng sai lệch là hành động vội vàng và vượt thẩm quyền."
    },
    {
      id: "R134", domain: "process", area: "procurement", topic: "Đóng mua sắm",
      q: {
        en: "A seller has delivered all items and the buyer's team accepted them. The final invoice is paid. According to PMI practice, what must still happen to complete the procurement closure?",
        vi: "Nhà cung cấp đã giao đủ hạng mục và nhóm bên mua đã chấp nhận. Hóa đơn cuối đã được thanh toán. Theo thực hành của PMI, cần làm gì nữa để hoàn tất việc đóng mua sắm?"
      },
      opts: [
        { en: "The seller's project manager signs the lessons learned register to confirm that the contract has ended", vi: "PM của nhà cung cấp ký vào sổ bài học kinh nghiệm để xác nhận hợp đồng đã kết thúc" },
        { en: "The contract is archived by the finance team, which automatically ends every remaining contract duty", vi: "Bộ phận tài chính lưu trữ hợp đồng, việc này tự động chấm dứt mọi nghĩa vụ hợp đồng còn lại" },
        { en: "The buyer gives the seller formal written notice that the contract is complete, and records are archived", vi: "Bên mua gửi cho bên bán thông báo chính thức bằng văn bản rằng hợp đồng đã hoàn tất, và hồ sơ được lưu trữ" },
        { en: "The sponsor renews the contract for a short term so that any later issues can still be covered", vi: "Nhà tài trợ gia hạn hợp đồng ngắn hạn để các vấn đề phát sinh sau vẫn được xử lý" }
      ],
      a: 2,
      exp: "Đáp án đúng: đóng mua sắm cần xác nhận chấp nhận sản phẩm, giải quyết các vấn đề còn lại, rồi bên mua gửi thông báo chính thức bằng văn bản rằng hợp đồng đã hoàn tất, và lưu trữ hồ sơ mua sắm. Chữ ký của nhà cung cấp trên sổ bài học kinh nghiệm không phải thủ tục đóng hợp đồng. Chỉ lưu trữ bên tài chính không thay thế thông báo chính thức. Gia hạn hợp đồng ngắn hạn trái với mục tiêu đóng hợp đồng."
    },
    {
      id: "R135", domain: "process", area: "procurement", topic: "Hợp đồng cho dự án agile",
      q: {
        en: "An organisation wants to hire a vendor to build a product whose requirements are expected to evolve. Which contracting approach BEST fits this agile situation?",
        vi: "Một tổ chức muốn thuê nhà cung cấp xây dựng sản phẩm mà yêu cầu dự kiến sẽ thay đổi. Cách ký hợp đồng nào phù hợp NHẤT với tình huống agile này?"
      },
      opts: [
        { en: "A fixed-price contract for the full scope, with detailed requirements frozen before the vendor starts work", vi: "Hợp đồng giá cố định cho toàn bộ phạm vi, với yêu cầu chi tiết được chốt trước khi nhà cung cấp bắt đầu" },
        { en: "A cost-plus contract with no limit on spending or review, so the vendor can follow every change freely", vi: "Hợp đồng chi phí cộng phí không giới hạn chi tiêu hay rà soát, để nhà cung cấp tự do theo mọi thay đổi" },
        { en: "A purchase order for the whole product, with penalties for any scope change after the agreed start date", vi: "Đơn đặt hàng cho toàn bộ sản phẩm, với phạt cho mọi thay đổi phạm vi sau ngày bắt đầu đã thống nhất" },
        { en: "A contract based on short increments, with regular reviews and the option to stop after any increment", vi: "Hợp đồng theo các increment ngắn, có rà soát định kỳ và tùy chọn dừng sau bất kỳ increment nào" }
      ],
      a: 3,
      exp: "Đáp án đúng: với yêu cầu thay đổi, hợp đồng chia theo increment ngắn, rà soát định kỳ và có điểm dừng giúp chia sẻ rủi ro, phản ứng với thay đổi và giảm thiệt hại nếu giá trị không như kỳ vọng. Giá cố định cho toàn phạm vi với yêu cầu đóng băng không hợp với yêu cầu thay đổi. Chi phí cộng phí không giới hạn không kiểm soát được chi tiêu. Đơn đặt hàng trọn gói phạt mọi thay đổi triệt tiêu tính linh hoạt agile."
    },
    {
      id: "R136", domain: "process", area: "procurement", topic: "Bất khả kháng",
      q: {
        en: "A seller informs you that a flood destroyed its factory, and it cannot deliver the components by the contract date. Which action should the project manager take FIRST?",
        vi: "Một nhà cung cấp báo rằng lũ lụt đã phá hủy nhà máy và họ không thể giao linh kiện đúng ngày theo hợp đồng. PM nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Impose the late-delivery penalties immediately, since the contract date is binding on the seller", vi: "Áp dụng ngay phạt giao trễ vì ngày trong hợp đồng ràng buộc nhà cung cấp" },
        { en: "Terminate the contract for default and invite the next ranked bidder to supply the components", vi: "Chấm dứt hợp đồng do vi phạm và mời nhà thầu xếp hạng kế tiếp cung cấp linh kiện" },
        { en: "Review the contract's force majeure and related clauses, then assess the options and impacts with the seller", vi: "Xem lại điều khoản bất khả kháng và các điều khoản liên quan, rồi cùng nhà cung cấp đánh giá phương án và tác động" },
        { en: "Accept the seller's new delivery date and quietly adjust the schedule baseline without any further review", vi: "Chấp nhận ngày giao mới của nhà cung cấp và lặng lẽ điều chỉnh baseline tiến độ mà không xem xét thêm" }
      ],
      a: 2,
      exp: "Đáp án đúng: trước hết cần xem hợp đồng có điều khoản bất khả kháng (force majeure) và các điều khoản liên quan hay không, rồi cùng nhà cung cấp phân tích phương án và tác động đến dự án. Phạt ngay hoặc chấm dứt vì vi phạm khi chưa xem điều khoản có thể sai về pháp lý và làm mất quyền lợi. Chấp nhận ngày mới và tự sửa baseline bỏ qua kiểm soát thay đổi và phân tích tác động."
    },
    {
      id: "R137", domain: "process", area: "procurement", topic: "Bảo lãnh thực hiện hợp đồng",
      q: {
        en: "The project depends on a small, new vendor to deliver a critical module, and the team worries that the vendor may fail to finish. Which procurement-related response transfers part of the financial exposure?",
        vi: "Dự án phụ thuộc vào một nhà cung cấp nhỏ, mới để giao một module quan trọng, và nhóm lo nhà cung cấp có thể không hoàn thành. Biện pháp nào liên quan đến mua sắm chuyển một phần rủi ro tài chính?"
      },
      opts: [
        { en: "Pay the vendor in full at the start so that its cash flow problems cannot delay the work", vi: "Trả đủ cho nhà cung cấp ngay từ đầu để các vấn đề dòng tiền của họ không làm chậm công việc" },
        { en: "Require a performance bond or guarantee from the vendor, and tie payments to accepted milestones", vi: "Yêu cầu nhà cung cấp có bảo lãnh thực hiện hợp đồng, và gắn thanh toán với các mốc đã nghiệm thu" },
        { en: "Run a weekly meeting with the vendor so that the team detects any problems very early on", vi: "Họp hằng tuần với nhà cung cấp để nhóm phát hiện mọi vấn đề rất sớm" },
        { en: "Add the vendor's work to the project contingency reserve calculation as a general uncertainty", vi: "Đưa công việc của nhà cung cấp vào tính dự phòng của dự án như một bất định chung" }
      ],
      a: 1,
      exp: "Đáp án đúng: bảo lãnh thực hiện (performance bond), bảo hành hoặc bảo hiểm cùng thanh toán theo mốc nghiệm thu chuyển một phần rủi ro tài chính sang bên thứ ba hoặc nhà cung cấp, đây là chiến lược chuyển giao rủi ro. Trả đủ trước làm bên mua mất đòn bẩy và tăng thiệt hại nếu thất bại. Họp hằng tuần là giám sát và giảm thiểu, không chuyển giao. Đưa vào dự phòng chung là chấp nhận rủi ro, không chuyển giao."
    },
    {
      id: "R138", domain: "process", area: "procurement", topic: "Hệ thống sàng lọc hồ sơ",
      q: {
        en: "Fourteen sellers responded to a request for proposal, and several do not meet the minimum certification required by the buyer. Which tool should the selection committee apply FIRST to narrow down the list?",
        vi: "Mười bốn nhà cung cấp đã phản hồi yêu cầu đề xuất, và một số không đạt chứng nhận tối thiểu mà bên mua yêu cầu. Hội đồng lựa chọn nên áp dụng công cụ nào ĐẦU TIÊN để thu hẹp danh sách?"
      },
      opts: [
        { en: "A screening system that removes the proposals that fail to meet the stated minimum requirements", vi: "Hệ thống sàng lọc loại các đề xuất không đáp ứng yêu cầu tối thiểu đã nêu" },
        { en: "A weighted scoring model applied to every proposal, including those that fail the minimum requirements", vi: "Mô hình chấm điểm có trọng số áp dụng cho mọi đề xuất, kể cả những đề xuất không đạt yêu cầu tối thiểu" },
        { en: "Negotiation with the lowest-priced seller before all of the other proposals have been fully reviewed", vi: "Đàm phán với nhà cung cấp giá thấp nhất trước khi mọi đề xuất khác được xem xét đầy đủ" },
        { en: "An independent estimate of each seller's price so that overpriced proposals are removed before any others", vi: "Ước tính độc lập giá của từng nhà cung cấp để loại các đề xuất giá quá cao trước mọi đề xuất khác" }
      ],
      a: 0,
      exp: "Đáp án đúng: hệ thống sàng lọc (screening system) loại sớm các đề xuất không đạt yêu cầu tối thiểu, giúp hội đồng tập trung đánh giá kỹ các đề xuất đủ điều kiện. Chấm điểm có trọng số cho mọi đề xuất, kể cả không đạt, lãng phí công sức. Đàm phán với bên giá thấp nhất trước khi xem xét đầy đủ làm mất tính cạnh tranh và công bằng. Ước tính giá độc lập là công cụ so sánh giá, không phải bước loại theo điều kiện tối thiểu."
    },
    {
      id: "R139", domain: "process", area: "procurement", topic: "Thẩm quyền ký hợp đồng",
      q: {
        en: "A seller asks the project manager to sign a contract amendment on the spot so that extra work can start. The project manager is not the organisation's authorised contracting officer. What should the project manager do?",
        vi: "Một nhà cung cấp yêu cầu PM ký ngay một phụ lục sửa đổi hợp đồng để công việc thêm bắt đầu. PM không phải là cán bộ có thẩm quyền ký hợp đồng của tổ chức. PM nên làm gì?"
      },
      opts: [
        { en: "Sign it, since the project manager is responsible for the project and for its delivery schedule", vi: "Ký, vì PM chịu trách nhiệm về dự án và lịch giao hàng của dự án" },
        { en: "Refer the request to the authorised contracting officer and follow the change control process", vi: "Chuyển yêu cầu cho cán bộ có thẩm quyền ký hợp đồng và tuân theo quy trình kiểm soát thay đổi" },
        { en: "Ask the team lead to sign instead, so that the project manager is not personally liable", vi: "Nhờ trưởng nhóm ký thay để PM không phải chịu trách nhiệm cá nhân" },
        { en: "Tell the seller to begin the work and finalise the signature at the next steering committee", vi: "Bảo nhà cung cấp bắt đầu làm và hoàn tất chữ ký ở buổi steering committee tới" }
      ],
      a: 1,
      exp: "Đáp án đúng: chỉ người có thẩm quyền ký hợp đồng mới được ràng buộc tổ chức; PM chuyển yêu cầu cho họ và đưa qua kiểm soát thay đổi. PM tự ký khi không có thẩm quyền là vượt quyền và tạo nghĩa vụ pháp lý. Nhờ trưởng nhóm ký thay là né tránh và cũng không có thẩm quyền. Cho nhà cung cấp làm trước, ký sau, là chấp nhận công việc ngoài hợp đồng, rủi ro tranh chấp và mất kiểm soát chi phí."
    },
    {
      id: "R140", domain: "process", area: "procurement", topic: "Thanh toán theo nghiệm thu",
      q: {
        en: "A seller submits an invoice for 60 percent of the contract price, stating that the work is mostly done. The contract ties payment to accepted milestones, and the second milestone has not yet been accepted. What should the project manager do?",
        vi: "Một nhà cung cấp gửi hóa đơn 60 phần trăm giá hợp đồng, nói rằng công việc gần xong. Hợp đồng gắn thanh toán với các mốc đã nghiệm thu, và mốc thứ hai chưa được nghiệm thu. PM nên làm gì?"
      },
      opts: [
        { en: "Check the invoice against the accepted milestones and contract payment terms, and pay only what is due", vi: "Đối chiếu hóa đơn với các mốc đã nghiệm thu và điều khoản thanh toán, và chỉ trả phần đến hạn" },
        { en: "Pay the invoice in full to preserve goodwill and recover any overpayment later against the final milestone", vi: "Trả đủ hóa đơn để giữ thiện chí và thu hồi phần trả thừa sau bằng mốc cuối cùng" },
        { en: "Reject the invoice entirely and stop all communication until the seller sends a corrected one", vi: "Bác bỏ hoàn toàn hóa đơn và ngừng mọi liên lạc cho đến khi nhà cung cấp gửi hóa đơn đã sửa" },
        { en: "Pay half of the invoice as a compromise so that both parties accept a share of the dispute", vi: "Trả một nửa hóa đơn như thỏa hiệp để cả hai bên cùng chấp nhận một phần tranh chấp" }
      ],
      a: 0,
      exp: "Đáp án đúng: hệ thống thanh toán phải tuân theo hợp đồng, đối chiếu hóa đơn với các mốc đã nghiệm thu và chỉ thanh toán phần đến hạn. Trả đủ để giữ thiện chí vi phạm điều khoản và làm bên mua mất đòn bẩy. Bác bỏ toàn bộ rồi ngừng liên lạc là thiếu hợp tác; hóa đơn có thể đúng một phần. Trả một nửa theo thỏa hiệp không dựa trên điều khoản hợp đồng, nên không có cơ sở."
    },
    {
      id: "B20", domain: "business", area: "procurement", topic: "Chống hối lộ",
      q: {
        en: "A vendor's local agent proposes making an unofficial payment to a government official to speed up a permit your project needs, saying it is normal practice there. What should the project manager do?",
        vi: "Đại diện địa phương của nhà cung cấp đề xuất trả một khoản không chính thức cho một quan chức để đẩy nhanh giấy phép mà dự án cần, nói rằng đó là thông lệ ở đó. PM nên làm gì?"
      },
      opts: [
        { en: "Allow it because the vendor, not your company, pays the fee and bears any legal responsibility", vi: "Cho phép vì nhà cung cấp, chứ không phải công ty anh/chị, trả khoản này và chịu mọi trách nhiệm pháp lý" },
        { en: "Allow it, but record the payment as a consulting expense so that the project books stay consistent", vi: "Cho phép nhưng ghi khoản thanh toán là chi phí tư vấn để sổ sách dự án nhất quán" },
        { en: "Ask the sponsor to approve it informally since local custom accepts such payments for permits", vi: "Nhờ nhà tài trợ phê duyệt không chính thức vì phong tục địa phương chấp nhận các khoản như vậy cho giấy phép" },
        { en: "Decline it, report it under the compliance policy, and review the vendor's anti-bribery commitments", vi: "Từ chối, báo cáo theo chính sách tuân thủ và rà soát cam kết chống hối lộ của nhà cung cấp" }
      ],
      a: 3,
      exp: "Đáp án đúng: hối lộ vi phạm pháp luật chống tham nhũng và chính sách của tổ chức bất kể thông lệ địa phương; PM từ chối, báo cáo theo chính sách tuân thủ và rà soát cam kết của nhà cung cấp. Cho rằng nhà cung cấp chịu trách nhiệm là sai vì tổ chức vẫn có thể chịu trách nhiệm liên đới. Ghi sổ thành chi phí tư vấn là che giấu, thêm vi phạm kế toán. Nhờ nhà tài trợ duyệt không chính thức biến hành vi trái luật thành quyết định của tổ chức."
    },
    {
      id: "P68", domain: "people", area: "communications", topic: "Thuật ngữ chuyên môn với nhà tài trợ",
      q: {
        en: "After a status meeting, a business sponsor tells you she could not follow the technical terms in the presentation and feels uninformed about real progress. What should you do FIRST?",
        vi: "Sau buổi họp tình hình, một nhà tài trợ phía kinh doanh nói chị không theo kịp các thuật ngữ kỹ thuật trong bài trình bày và cảm thấy không nắm được tiến độ thực. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Send her the complete technical design document so she can read the details at her own pace.", vi: "Gửi cho chị tài liệu thiết kế kỹ thuật đầy đủ để chị tự đọc chi tiết theo nhịp của mình." },
        { en: "Ask what she needs to know and agree on a plain-language format for future progress updates.", vi: "Hỏi chị cần biết thông tin gì và thống nhất một định dạng cập nhật tiến độ bằng ngôn ngữ dễ hiểu." },
        { en: "Ask the lead architect to attend every sponsor meeting and explain each technical term in person.", vi: "Đề nghị kiến trúc sư trưởng tham dự mọi buổi họp với nhà tài trợ và trực tiếp giải thích từng thuật ngữ." },
        { en: "Add a glossary of technical terms to the project wiki and tell her where she can find it.", vi: "Thêm bảng thuật ngữ kỹ thuật vào wiki dự án và cho chị biết nơi tìm thấy nó." }
      ],
      a: 1,
      exp: "Đáp án đúng: rào cản giao tiếp ở đây là thông điệp không phù hợp với người nhận, nên bước đầu là hỏi nhu cầu thông tin của nhà tài trợ và thống nhất định dạng dễ hiểu (điều chỉnh theo người nhận). Gửi tài liệu thiết kế đầy đủ làm vấn đề tệ hơn vì càng nhiều thuật ngữ. Mời kiến trúc sư dự mọi buổi họp tốn nguồn lực và không giải quyết gốc rễ là cách trình bày. Bảng thuật ngữ trên wiki đẩy việc tìm hiểu sang người nhận, chưa hỏi chị thực sự cần gì."
    },
    {
      id: "P69", domain: "people", area: "communications", topic: "Daily stand-up thành báo cáo",
      q: {
        en: "In a Scrum team, the daily stand-up has turned into a round of individual status reports addressed to the Scrum Master, and developers hardly talk to each other. How should the Scrum Master respond?",
        vi: "Trong một nhóm Scrum, buổi daily stand-up đã biến thành vòng báo cáo cá nhân gửi cho Scrum Master, và các lập trình viên hầu như không nói chuyện với nhau. Scrum Master nên phản ứng thế nào?"
      },
      opts: [
        { en: "Remind the team that the event is theirs and refocus it on the Sprint Goal and impediments.", vi: "Nhắc nhóm rằng sự kiện này là của họ và hướng lại vào Sprint Goal cùng các trở ngại." },
        { en: "Replace the stand-up with a written status report so that developers can skip the meeting.", vi: "Thay stand-up bằng báo cáo tình hình bằng văn bản để lập trình viên khỏi phải họp." },
        { en: "Take over the meeting and ask each person the same fixed set of questions to keep it short.", vi: "Tiếp quản buổi họp và hỏi mỗi người cùng một bộ câu hỏi cố định để giữ cho ngắn gọn." },
        { en: "Ask the product owner to run the stand-up because the team seems to look for direction.", vi: "Đề nghị product owner điều hành stand-up vì nhóm có vẻ đang cần được chỉ hướng." }
      ],
      a: 0,
      exp: "Đáp án đúng: daily stand-up là sự kiện để Developers tự lập kế hoạch và phối hợp hướng tới Sprint Goal; Scrum Master chỉ nhắc và hướng lại mục đích, cùng việc gỡ trở ngại. Thay bằng báo cáo viết làm mất trao đổi trực tiếp giữa các thành viên. Tiếp quản và hỏi theo mẫu cố định làm sự kiện càng giống báo cáo cho người quản lý. Giao cho product owner điều hành là sai vai trò và làm nhóm kém tự tổ chức hơn."
    },
    {
      id: "P70", domain: "people", area: "communications", topic: "Báo tin xấu về tiến độ",
      q: {
        en: "Testing reveals a defect that will delay a milestone promised to the customer by about three weeks. The customer's director does not yet know. What should you do?",
        vi: "Kiểm thử phát hiện một lỗi sẽ làm trễ khoảng ba tuần một cột mốc đã hứa với khách hàng. Giám đốc phía khách hàng chưa biết. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Hold the news until the team has recovered the schedule, then mention the delay in the final report.", vi: "Giữ tin cho đến khi nhóm lấy lại được tiến độ, rồi nhắc đến sự chậm trễ trong báo cáo cuối." },
        { en: "Send a short email to the director's assistant stating the new date and requesting acknowledgement.", vi: "Gửi email ngắn cho trợ lý của giám đốc nêu ngày mới và đề nghị xác nhận đã nhận." },
        { en: "Inform your own manager and let her decide whether and when the customer should be told.", vi: "Báo cho quản lý của mình và để chị quyết định có nên và khi nào thông báo cho khách hàng." },
        { en: "Tell the director promptly in person, explain the cause and impact, and present recovery options.", vi: "Báo ngay cho giám đốc trực tiếp, giải thích nguyên nhân, tác động và đưa ra các phương án khắc phục." }
      ],
      a: 3,
      exp: "Đáp án đúng: tin xấu cần được báo sớm, trực tiếp, kèm nguyên nhân, tác động và phương án khắc phục để giữ niềm tin và cho khách hàng cơ hội tham gia quyết định. Giấu tin chờ lấy lại tiến độ là thiếu minh bạch và rủi ro mất niềm tin lớn hơn nếu bị phát hiện. Email ngắn qua trợ lý là kênh nghèo thông tin với một thông điệp nghiêm trọng. Để quản lý quyết định có báo hay không là né trách nhiệm của PM đối với giao tiếp bên liên quan, trong khi việc nội bộ có thể thông báo song song."
    },
    {
      id: "P71", domain: "people", area: "communications", topic: "Information radiator cho nhóm phân tán",
      q: {
        en: "A distributed agile team keeps being interrupted by managers asking for progress updates. The team has an online task board, but few managers ever look at it. What is the MOST appropriate action?",
        vi: "Một nhóm agile phân tán liên tục bị các quản lý hỏi cập nhật tiến độ làm gián đoạn. Nhóm có bảng công việc trực tuyến nhưng ít quản lý xem. Hành động phù hợp nhất là gì?"
      },
      opts: [
        { en: "Schedule a weekly status call with all managers so that their questions are asked in one place.", vi: "Lên lịch một cuộc gọi tình hình hằng tuần với các quản lý để mọi câu hỏi được đặt ra ở một nơi." },
        { en: "Appoint one developer as the full-time contact who answers every question from the managers.", vi: "Chỉ định một lập trình viên làm đầu mối toàn thời gian trả lời mọi câu hỏi của các quản lý." },
        { en: "Make the board a visible information radiator and show managers how to read progress from it.", vi: "Biến bảng thành information radiator dễ thấy và hướng dẫn các quản lý đọc tiến độ từ đó." },
        { en: "Ask managers to submit questions through a form and promise a written reply within two days.", vi: "Yêu cầu các quản lý gửi câu hỏi qua biểu mẫu và hứa trả lời bằng văn bản trong hai ngày." }
      ],
      a: 2,
      exp: "Đáp án đúng: information radiator là cách giao tiếp kéo (pull) minh bạch của agile, giúp ai cũng thấy tiến độ mà không cần làm gián đoạn nhóm; cần hướng dẫn người xem sử dụng. Họp tình hình hằng tuần tạo thêm cuộc họp mà thông tin đã có sẵn. Dành một lập trình viên toàn thời gian làm đầu mối lãng phí năng lực và lại thêm một lớp trung gian. Biểu mẫu cùng cam kết trả lời bằng văn bản là quy trình nặng, vẫn gây công việc phát sinh cho nhóm."
    },
    {
      id: "P72", domain: "people", area: "communications", topic: "Tín hiệu phi ngôn ngữ trong họp",
      q: {
        en: "In a design review, a usually talkative engineer says 'fine' to a proposed change, but she avoids eye contact, crosses her arms and says nothing more. What should you do?",
        vi: "Trong buổi review thiết kế, một kỹ sư vốn hay nói nói 'ổn' với thay đổi được đề xuất, nhưng tránh ánh mắt, khoanh tay và không nói thêm gì. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Record her agreement in the minutes because she said fine, and move on to the next agenda item.", vi: "Ghi nhận sự đồng ý của cô vào biên bản vì cô đã nói ổn, rồi chuyển sang mục tiếp theo." },
        { en: "Ask her in front of the whole group to state exactly what is wrong with the proposed change.", vi: "Hỏi cô trước cả nhóm rằng chính xác thay đổi đề xuất có vấn đề gì." },
        { en: "Wait until the next scheduled review and see whether she raises any concern on her own.", vi: "Chờ đến buổi review kế tiếp xem cô có tự nêu mối lo ngại nào không." },
        { en: "Follow up privately after the meeting with open questions to find out whether she has concerns.", vi: "Gặp riêng cô sau cuộc họp với các câu hỏi mở để tìm hiểu cô có lo ngại gì không." }
      ],
      a: 3,
      exp: "Đáp án đúng: tín hiệu phi ngôn ngữ (nonverbal) mâu thuẫn với lời nói là dấu hiệu cần tìm hiểu thêm; gặp riêng với câu hỏi mở giúp cô nói thật mà không bị áp lực. Ghi nhận đồng ý chỉ dựa vào chữ ổn bỏ qua tín hiệu rõ ràng. Hỏi công khai trước cả nhóm có thể làm cô thấy bị ép và càng im lặng. Chờ buổi review sau là bị động và có thể để vấn đề thật gây hậu quả trước đó."
    },
    {
      id: "P73", domain: "people", area: "communications", topic: "Tin đồn hủy dự án",
      q: {
        en: "A rumor is spreading that the project will be cancelled and people will lose their jobs. Productivity is dropping, although management has made no such decision. What is the BEST action?",
        vi: "Một tin đồn lan ra rằng dự án sẽ bị hủy và mọi người sẽ mất việc. Năng suất đang giảm dù ban lãnh đạo chưa có quyết định nào như vậy. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Ignore the rumor because responding to it would give it credibility and attract more attention.", vi: "Bỏ qua tin đồn vì phản hồi sẽ làm nó có vẻ đáng tin và thu hút thêm chú ý." },
        { en: "Meet the team, share what is known and not yet known, and commit to update them as facts emerge.", vi: "Họp với nhóm, nói điều đã biết và chưa biết, và cam kết cập nhật khi có thông tin xác thực." },
        { en: "Ask each team member to sign a confidentiality statement and stop discussing the project outside the team.", vi: "Yêu cầu mỗi thành viên ký cam kết bảo mật và ngừng bàn về dự án bên ngoài nhóm." },
        { en: "Ask the sponsor to send a company-wide announcement that denies the rumor without giving details.", vi: "Đề nghị nhà tài trợ gửi thông báo toàn công ty phủ nhận tin đồn nhưng không nêu chi tiết." }
      ],
      a: 1,
      exp: "Đáp án đúng: tin đồn nảy sinh khi thiếu thông tin; giao tiếp cởi mở, trung thực về điều đã biết và chưa biết, kèm cam kết cập nhật, khôi phục niềm tin và tập trung của nhóm. Bỏ qua để tin đồn tự tan thường làm nó lan rộng hơn. Bắt ký cam kết bảo mật coi vấn đề như rò rỉ thông tin và làm tăng nghi ngờ. Phủ nhận mà không có chi tiết, trong khi chính ban lãnh đạo cũng chưa quyết định, có thể thành lời hứa sai và làm mất uy tín khi tình hình thay đổi."
    },
    {
      id: "P74", domain: "people", area: "communications", topic: "Phản hồi từ stakeholder ở Sprint Review",
      q: {
        en: "On an agile project, stakeholders rarely attend Sprint Reviews, so the team receives feedback only after release, when changes are expensive. As the agile project manager, what should you do?",
        vi: "Trong một dự án agile, các bên liên quan hiếm khi dự Sprint Review nên nhóm chỉ nhận phản hồi sau khi phát hành, lúc thay đổi rất tốn kém. Là quản lý dự án agile, anh/chị nên làm gì?"
      },
      opts: [
        { en: "Ask the sponsor to make attendance mandatory by adding the reviews to stakeholders' performance goals.", vi: "Đề nghị nhà tài trợ bắt buộc tham dự bằng cách đưa các buổi review vào mục tiêu đánh giá của họ." },
        { en: "Cancel the Sprint Reviews and replace them with a single demonstration before each major release.", vi: "Hủy các Sprint Review và thay bằng một buổi demo duy nhất trước mỗi lần phát hành lớn." },
        { en: "Ask stakeholders why they skip the reviews, then adapt the timing and format to make them worthwhile.", vi: "Hỏi các bên vì sao họ bỏ review, rồi điều chỉnh thời điểm và hình thức để buổi review đáng tham dự." },
        { en: "Record each demo and email the video to stakeholders with a request for written comments.", vi: "Ghi hình mỗi buổi demo và email video cho các bên kèm yêu cầu góp ý bằng văn bản." }
      ],
      a: 2,
      exp: "Đáp án đúng: cần hiểu nguyên nhân vắng mặt rồi điều chỉnh để buổi review có giá trị với họ; phản hồi sớm và thường xuyên là cốt lõi của agile. Bắt buộc bằng đánh giá hiệu suất là ép buộc, không giải quyết lý do và phá hoại quan hệ. Hủy review làm phản hồi còn đến muộn hơn. Gửi video và xin góp ý bằng văn bản là giao tiếp một chiều, thường ít phản hồi và mất tính tương tác của buổi demo."
    },
    {
      id: "P75", domain: "people", area: "communications", topic: "Quá tải email dự án",
      q: {
        en: "Team members complain that they receive over fifty project emails a day and miss important decisions. The communications management plan says every update goes to every member by email. What should you do?",
        vi: "Các thành viên phàn nàn nhận hơn năm mươi email dự án mỗi ngày và bỏ lỡ các quyết định quan trọng. Kế hoạch quản lý giao tiếp quy định mọi cập nhật gửi cho mọi thành viên qua email. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Review needs with the team and update the plan to match each topic with a suitable channel and audience.", vi: "Rà soát nhu cầu cùng nhóm và cập nhật kế hoạch để mỗi chủ đề có kênh và nhóm nhận phù hợp." },
        { en: "Ask team members to create inbox filtering rules and continue following the existing plan exactly as written.", vi: "Yêu cầu các thành viên tạo quy tắc lọc hộp thư và tiếp tục thực hiện kế hoạch hiện có đúng như đã viết." },
        { en: "Stop sending updates by email and tell team members to ask you whenever they need information.", vi: "Ngừng gửi cập nhật qua email và bảo các thành viên hỏi anh/chị mỗi khi cần thông tin." },
        { en: "Send a weekly digest to managers only, because team members can follow the shared drive.", vi: "Chỉ gửi bản tổng hợp hằng tuần cho các quản lý vì thành viên có thể theo dõi trên ổ đĩa chung." }
      ],
      a: 0,
      exp: "Đáp án đúng: kế hoạch giao tiếp không còn hiệu quả thì phải được rà soát và cập nhật cùng nhóm, ghép từng loại thông tin với kênh và đối tượng phù hợp. Bảo mọi người tự lọc hộp thư giữ nguyên nguyên nhân gốc là kế hoạch kém. Ngừng gửi và bắt mọi người hỏi PM tạo nút thắt cổ chai và biến giao tiếp thành kéo qua một cá nhân. Chỉ gửi tổng hợp cho quản lý làm thành viên thiếu thông tin cần để làm việc."
    },
    {
      id: "P76", domain: "people", area: "communications", topic: "Yêu cầu bằng lời qua điện thoại",
      q: {
        en: "A client's manager phones you and asks to add a small report to the deliverables. You say 'sure', and hang up. The contract defines a formal change process. What should you do FIRST?",
        vi: "Quản lý phía khách hàng gọi điện đề nghị thêm một báo cáo nhỏ vào sản phẩm bàn giao. Anh/chị nói được và cúp máy. Hợp đồng quy định quy trình thay đổi chính thức. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Assess the request's impact and confirm it in writing, then route it through change control.", vi: "Đánh giá tác động của yêu cầu và xác nhận bằng văn bản, rồi đưa qua kiểm soát thay đổi." },
        { en: "Tell the team to start the work right away because it is small and the relationship matters.", vi: "Bảo nhóm bắt tay làm ngay vì việc nhỏ và mối quan hệ với khách hàng là quan trọng." },
        { en: "Wait until the client sends a formal written request, since verbal requests have no value here.", vi: "Chờ khách hàng gửi yêu cầu chính thức bằng văn bản, vì yêu cầu bằng lời không có giá trị ở đây." },
        { en: "Add the report to the low-priority backlog and deliver it only if the schedule allows it.", vi: "Thêm báo cáo vào backlog ưu tiên thấp và chỉ giao nếu tiến độ cho phép." }
      ],
      a: 0,
      exp: "Đáp án đúng: yêu cầu bằng lời vẫn phải được ghi nhận, đánh giá tác động và xác nhận bằng văn bản rồi đi qua kiểm soát thay đổi; giao tiếp chính thức bằng văn bản bảo vệ cả hai phía. Bắt tay làm ngay bỏ qua quy trình và gây mở rộng phạm vi âm thầm. Chờ khách gửi văn bản là bị động, trong khi PM nên chủ động xác nhận. Đưa vào backlog ưu tiên thấp là làm việc ngoài phạm vi đã duyệt mà không có quyết định chính thức."
    },
    {
      id: "P77", domain: "business", area: "communications", topic: "Bảo mật thông tin dự án",
      q: {
        en: "A developer proudly shows you screenshots of an unreleased feature that she posted on her personal social media account. The customer's contract classifies such information as confidential. What should you do FIRST?",
        vi: "Một lập trình viên tự hào cho anh/chị xem ảnh chụp màn hình của một tính năng chưa phát hành mà cô đã đăng lên mạng xã hội cá nhân. Hợp đồng với khách hàng xếp loại thông tin này là bảo mật. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Report her at once to human resources and recommend formal disciplinary action against her.", vi: "Báo ngay cho bộ phận nhân sự và đề xuất kỷ luật chính thức đối với cô." },
        { en: "Let it pass this time, because deleting the post might attract more attention to the screenshots.", vi: "Bỏ qua lần này vì việc xóa bài có thể thu hút thêm sự chú ý vào các ảnh chụp." },
        { en: "Ask her to remove the post now, explain the confidentiality obligations and assess any exposure.", vi: "Yêu cầu cô gỡ bài ngay, giải thích nghĩa vụ bảo mật và đánh giá mức độ lộ thông tin." },
        { en: "Send the customer a formal breach notice before discussing anything with the developer or her manager.", vi: "Gửi khách hàng thông báo vi phạm chính thức trước khi trao đổi với lập trình viên hay quản lý của cô." }
      ],
      a: 2,
      exp: "Đáp án đúng: việc đầu tiên là ngăn thiệt hại lan rộng bằng cách gỡ bài, đồng thời giải thích nghĩa vụ bảo mật và đánh giá mức độ lộ thông tin để quyết định bước tiếp (kể cả thông báo khách hàng nếu cần). Báo kỷ luật ngay là nhảy sang hình phạt khi chưa kiểm soát sự việc. Bỏ qua là vi phạm trách nhiệm về bảo mật và đạo đức. Thông báo khách hàng trước khi nắm sự việc và xử lý nội bộ là sai thứ tự, thiếu dữ kiện đánh giá."
    },
    {
      id: "P78", domain: "people", area: "communications", topic: "Chọn phương tiện theo độ phong phú",
      q: {
        en: "Two product owners in different countries disagree by email about feature priorities, and each reply sounds sharper than the last. The issue is a complex trade-off. What is the BEST way forward?",
        vi: "Hai product owner ở hai nước bất đồng qua email về độ ưu tiên tính năng, và mỗi email trả lời lại gay gắt hơn. Vấn đề là một sự đánh đổi phức tạp. Cách tốt nhất để tiến tới là gì?"
      },
      opts: [
        { en: "Ask them to write longer and more detailed emails so that each position is fully documented.", vi: "Yêu cầu họ viết email dài và chi tiết hơn để mỗi lập trường được ghi lại đầy đủ." },
        { en: "Set up a facilitated video call to discuss the trade-off, then circulate a short written summary.", vi: "Tổ chức cuộc gọi video có điều phối để bàn sự đánh đổi, rồi gửi bản tóm tắt ngắn bằng văn bản." },
        { en: "Copy their managers on the email thread so that both feel accountable for keeping a polite tone.", vi: "Cho quản lý của hai người vào email để cả hai có trách nhiệm giữ giọng điệu lịch sự." },
        { en: "Decide the priorities yourself from the email thread and send both of them the final ranking.", vi: "Tự quyết định độ ưu tiên từ chuỗi email và gửi cho cả hai bảng xếp hạng cuối cùng." }
      ],
      a: 1,
      exp: "Đáp án đúng: vấn đề phức tạp và dễ gây hiểu lầm cần phương tiện giàu thông tin (video, trao đổi hai chiều), có điều phối, sau đó văn bản hóa kết quả. Viết email dài hơn vẫn là kênh nghèo ngữ điệu và làm căng thẳng thêm. Cho quản lý vào email là leo thang sớm và tạo áp lực. Tự quyết định thay hai product owner bỏ qua chuyên môn của họ và làm mất cam kết với kết quả."
    },
    {
      id: "P79", domain: "people", area: "communications", topic: "Tần suất báo cáo theo nhu cầu lãnh đạo",
      q: {
        en: "A newly appointed executive asks for daily written status reports, but the communications management plan agreed with stakeholders says bi-weekly. Daily reports would cost about a day of effort each week. What should you do?",
        vi: "Một lãnh đạo mới nhậm chức yêu cầu báo cáo tình hình hằng ngày bằng văn bản, trong khi kế hoạch quản lý giao tiếp đã thống nhất với các bên quy định hai tuần một lần. Báo cáo hằng ngày tốn khoảng một ngày công mỗi tuần. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Decline the request politely, since the approved communications plan already defines the reporting frequency.", vi: "Từ chối lịch sự vì kế hoạch giao tiếp đã duyệt đã quy định tần suất báo cáo." },
        { en: "Start producing daily reports immediately and absorb the extra effort so the executive stays satisfied.", vi: "Bắt đầu làm báo cáo hằng ngày ngay và tự gánh phần công sức thêm để lãnh đạo hài lòng." },
        { en: "Ask the sponsor to tell the executive that the current frequency is the standard for this project.", vi: "Nhờ nhà tài trợ nói với lãnh đạo rằng tần suất hiện tại là chuẩn của dự án này." },
        { en: "Explore the executive's needs, offer options such as a live dashboard, and update the plan once agreed.", vi: "Tìm hiểu nhu cầu của lãnh đạo, đưa các lựa chọn như dashboard trực tiếp, và cập nhật kế hoạch khi đã thống nhất." }
      ],
      a: 3,
      exp: "Đáp án đúng: nhu cầu thông tin của bên liên quan thay đổi thì tìm hiểu nhu cầu thật, đưa lựa chọn hiệu quả chi phí (như dashboard) và cập nhật kế hoạch giao tiếp theo thỏa thuận. Từ chối chỉ vì kế hoạch đã duyệt là cứng nhắc với một bên liên quan quyền lực. Tự gánh thêm công sức ngoài kế hoạch làm tăng chi phí ngầm và không bền. Nhờ nhà tài trợ ép lãnh đạo chấp nhận là đẩy vấn đề lên không cần thiết và gây căng thẳng."
    },
    {
      id: "P80", domain: "people", area: "communications", topic: "Thông điệp mâu thuẫn từ hai trưởng nhóm",
      q: {
        en: "On a hybrid project, two team leads gave the customer different dates for the same release, causing confusion and calls to your manager. What should you do FIRST?",
        vi: "Trong một dự án lai, hai trưởng nhóm đã đưa cho khách hàng hai ngày khác nhau cho cùng một bản phát hành, gây nhầm lẫn và các cuộc gọi tới quản lý của anh/chị. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Apologize to the customer for the confusion and promise the earlier date to stay on the safe side.", vi: "Xin lỗi khách hàng về sự nhầm lẫn và hứa ngày sớm hơn để cho chắc." },
        { en: "Tell both leads to stop contacting the customer and route all customer contact through your manager.", vi: "Bảo hai trưởng nhóm ngừng liên hệ khách hàng và chuyển mọi liên hệ qua quản lý của anh/chị." },
        { en: "Confirm the correct date with both leads, then give the customer one consistent message.", vi: "Xác nhận ngày đúng với cả hai trưởng nhóm rồi đưa cho khách hàng một thông điệp thống nhất." },
        { en: "Ask the customer to choose whichever date suits them and plan the release around that choice.", vi: "Đề nghị khách hàng chọn ngày nào phù hợp với họ và lập kế hoạch phát hành theo lựa chọn đó." }
      ],
      a: 2,
      exp: "Đáp án đúng: cần xác lập sự thật (ngày đúng dựa trên kế hoạch và năng lực thực) rồi truyền đạt một thông điệp nhất quán từ một nguồn thống nhất. Hứa ngày sớm hơn mà chưa kiểm chứng tạo cam kết có thể không giữ được. Cấm trưởng nhóm liên hệ và dồn qua quản lý tạo nút thắt và không xử lý nguyên nhân. Để khách hàng chọn ngày bỏ qua thực tế năng lực và biến kế hoạch thành thỏa hiệp không có cơ sở."
    },
    {
      id: "P81", domain: "people", area: "communications", topic: "Giao tiếp khi sự cố production",
      q: {
        en: "A critical production incident takes down a customer-facing service. Team members are tweeting updates, executives call the engineers directly, and customers receive contradictory information. What is the BEST action?",
        vi: "Một sự cố production nghiêm trọng làm ngừng dịch vụ hướng tới khách hàng. Các thành viên tự đăng cập nhật lên mạng xã hội, lãnh đạo gọi trực tiếp kỹ sư, và khách hàng nhận thông tin mâu thuẫn. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Ask the team to stay silent externally until the root cause is known and refer all questions to you.", vi: "Yêu cầu nhóm im lặng với bên ngoài cho đến khi biết nguyên nhân gốc và chuyển mọi câu hỏi cho anh/chị." },
        { en: "Let each stakeholder group contact the team member closest to their issue to speed up updates.", vi: "Để từng nhóm bên liên quan liên hệ thành viên gần vấn đề của họ nhất để cập nhật nhanh hơn." },
        { en: "Wait until the incident is resolved and then publish one detailed post-incident report for everyone.", vi: "Chờ sự cố được khắc phục rồi công bố một báo cáo sau sự cố chi tiết cho mọi người." },
        { en: "Name one spokesperson, share short factual updates at fixed intervals and keep the team on the fix.", vi: "Chỉ định một người phát ngôn, chia sẻ cập nhật ngắn gọn dựa trên sự kiện theo chu kỳ cố định và để nhóm tập trung sửa lỗi." }
      ],
      a: 3,
      exp: "Đáp án đúng: giao tiếp khủng hoảng cần một đầu mối phát ngôn và cập nhật ngắn, dựa trên dữ kiện, đều đặn, để thông tin nhất quán và nhóm kỹ thuật không bị gián đoạn. Im lặng hoàn toàn đến khi biết nguyên nhân làm khách hàng và lãnh đạo mất niềm tin vì không có thông tin. Để mọi nhóm liên hệ trực tiếp từng kỹ sư làm gián đoạn việc sửa lỗi và thông tin lại mâu thuẫn. Chỉ báo cáo sau khi xong bỏ qua nhu cầu thông tin ngay trong lúc sự cố."
    },
    {
      id: "P82", domain: "people", area: "communications", topic: "Biên bản và việc cần làm sau họp",
      q: {
        en: "After each weekly steering meeting, several action items go unfinished because nobody remembers who agreed to what. The minutes are written two weeks later. What should you do?",
        vi: "Sau mỗi buổi họp ban chỉ đạo hằng tuần, nhiều việc cần làm không được hoàn thành vì không ai nhớ ai đã nhận việc gì. Biên bản được viết sau hai tuần. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Record decisions, actions, owners and dates during the meeting and issue the minutes within a day.", vi: "Ghi quyết định, việc cần làm, người phụ trách và ngày hạn ngay trong họp và gửi biên bản trong vòng một ngày." },
        { en: "Ask the committee to meet twice a week so that unfinished action items are reviewed sooner.", vi: "Đề nghị ban họp hai lần một tuần để các việc chưa xong được rà soát sớm hơn." },
        { en: "Assign every action item to yourself so that one accountable person does all of the follow-up work.", vi: "Giao mọi việc cần làm cho chính mình để một người chịu trách nhiệm thực hiện toàn bộ công việc theo dõi." },
        { en: "Stop writing minutes and rely on the shared presentation slides to show what was discussed.", vi: "Ngừng viết biên bản và dựa vào các slide trình bày chung để biết đã thảo luận gì." }
      ],
      a: 0,
      exp: "Đáp án đúng: biên bản hiệu quả ghi quyết định, việc cần làm, người phụ trách và hạn ngay trong cuộc họp, và gửi sớm để mọi người cùng xác nhận. Họp thêm làm tăng gánh nặng mà không giải quyết việc ghi nhận. Gom hết việc về mình biến PM thành nút thắt và làm mất trách nhiệm của người được giao. Bỏ biên bản và dựa vào slide mất bằng chứng về quyết định và ai chịu trách nhiệm."
    },
    {
      id: "P83", domain: "people", area: "communications", topic: "Dự báo phát hành minh bạch",
      q: {
        en: "On an agile project, the customer asks for a firm go-live date for a large scope, but the team's velocity varies from sprint to sprint. How should you communicate the forecast?",
        vi: "Trong một dự án agile, khách hàng đòi một ngày go-live chắc chắn cho phạm vi lớn, nhưng velocity của nhóm thay đổi giữa các sprint. Anh/chị nên truyền đạt dự báo như thế nào?"
      },
      opts: [
        { en: "Give the date based on the highest velocity achieved so far to keep the customer positive.", vi: "Đưa ra ngày dựa trên velocity cao nhất từng đạt được để giữ khách hàng lạc quan." },
        { en: "Share a date range from historical velocity and the remaining backlog, refreshed each sprint.", vi: "Chia sẻ khoảng ngày dựa trên velocity lịch sử và backlog còn lại, cập nhật sau mỗi sprint." },
        { en: "Decline to give any date, explaining that agile teams cannot forecast delivery under any conditions.", vi: "Từ chối đưa bất kỳ ngày nào, giải thích rằng nhóm agile không thể dự báo giao hàng trong mọi điều kiện." },
        { en: "Use the planned velocity from the first sprint and commit to the resulting date in writing.", vi: "Dùng velocity kế hoạch của sprint đầu và cam kết ngày kết quả bằng văn bản." }
      ],
      a: 1,
      exp: "Đáp án đúng: dự báo agile dựa trên dữ liệu thực (velocity lịch sử, backlog còn lại), thể hiện dưới dạng khoảng và cập nhật thường xuyên bằng biểu đồ như release burn-up, nên trung thực và đủ hữu ích cho khách hàng. Dùng velocity cao nhất là lạc quan quá mức. Từ chối mọi dự báo là sai, agile vẫn dự báo được dựa trên bằng chứng. Velocity kế hoạch của sprint đầu chưa có dữ liệu thực và cam kết bằng văn bản làm tăng rủi ro vỡ kỳ vọng."
    },
    {
      id: "P84", domain: "people", area: "communications", topic: "Chỉ trích công khai trên kênh chung",
      q: {
        en: "In the shared team chat channel, a developer publicly criticizes a tester's work in harsh words. Other members have gone quiet. What should you do FIRST?",
        vi: "Trong kênh chat chung của nhóm, một lập trình viên chỉ trích công việc của một tester bằng lời lẽ gay gắt trước mọi người. Các thành viên khác đã im lặng. Anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Speak privately with the developer about the impact of his tone, then reinforce the team's communication norms.", vi: "Nói chuyện riêng với lập trình viên về tác động của giọng điệu, rồi củng cố quy tắc giao tiếp của nhóm." },
        { en: "Reply in the channel with a public reprimand so that everyone understands what behavior is clearly not acceptable.", vi: "Trả lời trong kênh bằng lời khiển trách công khai để mọi người hiểu hành vi nào rõ ràng là không chấp nhận được." },
        { en: "Ask the tester to answer in the channel, defend the work and show that the criticism is wrong.", vi: "Yêu cầu tester đáp lại trong kênh, bảo vệ công việc và chứng minh chỉ trích là sai." },
        { en: "Wait to see whether the team resolves the exchange itself, because stepping in could seem heavy-handed.", vi: "Chờ xem nhóm có tự giải quyết cuộc trao đổi không, vì can thiệp có thể bị coi là quá tay." }
      ],
      a: 0,
      exp: "Đáp án đúng: xử lý riêng với người chỉ trích, nêu rõ tác động, rồi củng cố quy tắc nhóm (team charter) bảo vệ môi trường giao tiếp tôn trọng. Khiển trách công khai làm người bị phê bình xấu hổ và tạo thêm sợ hãi trong nhóm. Bảo tester đáp lại công khai kéo dài cuộc tranh cãi và đặt gánh nặng lên nạn nhân. Chờ nhóm tự giải quyết là bị động trong khi các thành viên đã im lặng, dấu hiệu mất an toàn."
    },
    {
      id: "P85", domain: "people", area: "communications", topic: "Báo cáo tóm tắt điều hành",
      q: {
        en: "The steering committee complains that your 30-page monthly report hides the key problems. Members have little time and want to make decisions quickly. What should you do?",
        vi: "Ban chỉ đạo phàn nàn báo cáo hằng tháng 30 trang của anh/chị che mất các vấn đề chính. Các thành viên ít thời gian và muốn ra quyết định nhanh. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Keep the full report for completeness and ask members to read the sections relevant to them.", vi: "Giữ báo cáo đầy đủ cho trọn vẹn và đề nghị các thành viên đọc các phần liên quan đến họ." },
        { en: "Add a one-page summary of status, top risks and decisions needed, and move the detail to an appendix.", vi: "Thêm bản tóm tắt một trang về tình hình, rủi ro hàng đầu và quyết định cần đưa ra, chuyển chi tiết vào phụ lục." },
        { en: "Replace the report with a verbal update at each meeting so that the discussion stays open and interactive.", vi: "Thay báo cáo bằng cập nhật bằng lời trong mỗi cuộc họp để cuộc thảo luận luôn cởi mở và tương tác." },
        { en: "Send the report earlier each month so that members have more time to read it before meetings.", vi: "Gửi báo cáo sớm hơn mỗi tháng để các thành viên có thêm thời gian đọc trước cuộc họp." }
      ],
      a: 1,
      exp: "Đáp án đúng: nhà quản lý cấp cao cần thông tin cô đọng, tập trung vào tình hình, rủi ro chính và quyết định cần đưa ra, với chi tiết ở phụ lục cho ai cần. Giữ báo cáo dài chỉ đổ việc lọc thông tin cho người đọc. Chỉ báo cáo bằng lời không để lại hồ sơ và thông tin dễ bị sót. Gửi sớm hơn không giải quyết vấn đề thông điệp bị chìm trong khối lượng lớn."
    },
    {
      id: "P86", domain: "people", area: "communications", topic: "Truyền thông cho người dùng cuối trước go-live",
      q: {
        en: "Two weeks before go-live of a new HR system, you learn that many end users have not heard about the change and fear it will cost jobs. What is the BEST action?",
        vi: "Hai tuần trước khi go-live hệ thống nhân sự mới, anh/chị phát hiện nhiều người dùng cuối chưa biết về thay đổi và lo rằng nó sẽ làm mất việc. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Rely on department managers to pass the news on, since they know their own teams best.", vi: "Dựa vào các quản lý phòng ban để truyền tin, vì họ hiểu đội của mình nhất." },
        { en: "Postpone go-live until every user has attended a formal training session on the new system.", vi: "Hoãn go-live cho đến khi mọi người dùng đã dự một buổi đào tạo chính thức về hệ thống mới." },
        { en: "Run targeted end-user communication on benefits and impacts, and open channels for questions.", vi: "Thực hiện truyền thông có mục tiêu cho người dùng cuối về lợi ích và tác động, và mở kênh giải đáp." },
        { en: "Publish the go-live date on the intranet and refer users to the help pages of the system.", vi: "Đăng ngày go-live lên mạng nội bộ và hướng người dùng đến các trang trợ giúp của hệ thống." }
      ],
      a: 2,
      exp: "Đáp án đúng: người dùng lo lắng cần truyền thông có mục tiêu, giải thích lợi ích và tác động, và có kênh hai chiều để hỏi, hỗ trợ quản lý thay đổi trước go-live. Chỉ dựa vào quản lý phòng ban khiến thông điệp không đồng nhất và có thể bị bỏ sót. Hoãn go-live chỉ để đào tạo là phản ứng quá mức khi chưa thử cách truyền thông. Chỉ đăng ngày lên mạng nội bộ là thông tin một chiều, không giải quyết nỗi lo."
    },
    {
      id: "P87", domain: "people", area: "communications", topic: "Scrum of Scrums",
      q: {
        en: "Four Scrum teams build one product and keep discovering at the end of sprints that their work depends on each other. Each team's own planning is sound. What is the MOST appropriate response?",
        vi: "Bốn nhóm Scrum cùng xây một sản phẩm và liên tục phát hiện cuối sprint rằng công việc của họ phụ thuộc lẫn nhau. Việc lập kế hoạch của từng nhóm vẫn tốt. Phản ứng phù hợp nhất là gì?"
      },
      opts: [
        { en: "Merge the four teams into one large team that plans and meets together every day.", vi: "Gộp bốn nhóm thành một nhóm lớn cùng lập kế hoạch và họp chung mỗi ngày." },
        { en: "Ask the project manager to assign each cross-team dependency in advance and track them centrally.", vi: "Yêu cầu quản lý dự án giao trước từng phụ thuộc giữa các nhóm và theo dõi tập trung." },
        { en: "Hold a monthly status meeting where team leads report completed items and upcoming releases.", vi: "Tổ chức họp tình hình hằng tháng để các trưởng nhóm báo cáo mục đã xong và các bản phát hành sắp tới." },
        { en: "Set up a regular Scrum of Scrums where representatives share progress, dependencies and impediments.", vi: "Thiết lập Scrum of Scrums định kỳ để đại diện các nhóm chia sẻ tiến độ, phụ thuộc và trở ngại." }
      ],
      a: 3,
      exp: "Đáp án đúng: Scrum of Scrums là cách phối hợp nhẹ giữa nhiều nhóm, đại diện các nhóm thường xuyên chia sẻ tiến độ, phụ thuộc và trở ngại để phát hiện sớm. Gộp thành nhóm lớn làm mất tính gọn nhẹ và hiệu quả của nhóm nhỏ. Giao phụ thuộc từ trước và theo dõi tập trung là kiểm soát từ trên xuống, kém linh hoạt trong agile. Họp hằng tháng quá thưa nên các phụ thuộc vẫn phát hiện trễ."
    },
    {
      id: "P88", domain: "people", area: "communications", topic: "Đường leo thang khi đối tác không phản hồi",
      q: {
        en: "A subcontractor's engineer has not replied to three emails about an integration question that blocks a task. The communications management plan defines an escalation path. What should you do NEXT?",
        vi: "Kỹ sư của nhà thầu phụ không trả lời ba email về một câu hỏi tích hợp đang chặn một công việc. Kế hoạch quản lý giao tiếp có quy định đường leo thang. Anh/chị nên làm gì TIẾP THEO?"
      },
      opts: [
        { en: "Send a fourth email in capital letters marked urgent and copy the subcontractor's chief executive.", vi: "Gửi email thứ tư viết hoa đánh dấu khẩn và gửi kèm cho giám đốc điều hành của nhà thầu phụ." },
        { en: "Redo the integration work in-house so that the task no longer depends on the subcontractor.", vi: "Tự làm lại phần tích hợp trong nội bộ để công việc không còn phụ thuộc nhà thầu phụ." },
        { en: "Try a call or chat, then follow the plan's escalation path to his manager if he stays silent.", vi: "Thử gọi điện hoặc chat, rồi theo đường leo thang trong kế hoạch tới quản lý của anh ta nếu vẫn im lặng." },
        { en: "Report the non-response to the procurement team and ask them to apply a contractual penalty.", vi: "Báo việc không phản hồi cho bộ phận mua sắm và đề nghị áp dụng phạt theo hợp đồng." }
      ],
      a: 2,
      exp: "Đáp án đúng: thử kênh khác (gọi, chat) vì email có thể bị bỏ sót, nếu vẫn không phản hồi thì leo thang đúng bước theo kế hoạch giao tiếp tới quản lý của người đó. Gửi email thứ tư viết hoa và cc giám đốc là leo thang quá cao, làm hỏng quan hệ. Tự làm lại trong nội bộ lãng phí công sức và bỏ qua nghĩa vụ của nhà thầu. Yêu cầu phạt hợp đồng là hành động cực đoan khi chưa thử các bước giao tiếp theo kế hoạch."
    },
    {
      id: "P89", domain: "people", area: "communications", topic: "An toàn tâm lý khi báo tin xấu",
      q: {
        en: "You learn that a developer knew for a week that a story would not finish this sprint but said nothing, afraid of being blamed. What is the BEST way to improve communication in the team?",
        vi: "Anh/chị biết rằng một lập trình viên đã biết một tuần trước rằng một story sẽ không xong trong sprint này nhưng không nói gì vì sợ bị đổ lỗi. Cách tốt nhất để cải thiện giao tiếp trong nhóm là gì?"
      },
      opts: [
        { en: "Build a safe environment where early bad news is welcomed, and thank people who raise problems quickly.", vi: "Xây dựng môi trường an toàn nơi tin xấu sớm được chào đón, và cảm ơn những người nêu vấn đề kịp thời." },
        { en: "Require developers to submit a signed written risk statement every day and keep it in their records.", vi: "Yêu cầu lập trình viên nộp bản tuyên bố rủi ro có ký tên mỗi ngày và lưu vào hồ sơ của họ." },
        { en: "Warn the team that hidden problems will be counted against them in the yearly performance review.", vi: "Cảnh báo nhóm rằng các vấn đề bị che giấu sẽ bị tính vào đánh giá hiệu suất hằng năm của họ." },
        { en: "Ask the developer to apologize at the next retrospective so that others learn the consequence.", vi: "Yêu cầu lập trình viên xin lỗi tại retrospective tiếp theo để người khác thấy hậu quả." }
      ],
      a: 0,
      exp: "Đáp án đúng: nhóm chỉ báo tin xấu sớm khi cảm thấy an toàn tâm lý; PM cần hoan nghênh và cảm ơn việc nêu vấn đề kịp thời để minh bạch trở thành thói quen. Bắt ký tuyên bố rủi ro mỗi ngày tạo thủ tục và tâm lý bị giám sát. Dọa tính vào đánh giá hiệu suất làm nỗi sợ nặng hơn và che giấu nhiều hơn. Bắt xin lỗi công khai là làm xấu hổ, phá hủy sự tin cậy và không giải quyết nguyên nhân văn hóa."
    },
    {
      id: "R141", domain: "people", area: "communications", topic: "Phân tích nhu cầu thông tin",
      q: {
        en: "You are starting to plan communications for a project with stakeholders in six departments and two external vendors. What should you do FIRST to decide what information each group needs, when, and in what format?",
        vi: "Anh/chị bắt đầu lập kế hoạch giao tiếp cho một dự án có các bên liên quan ở sáu phòng ban và hai nhà cung cấp bên ngoài. Anh/chị nên làm gì ĐẦU TIÊN để xác định mỗi nhóm cần thông tin gì, khi nào và định dạng nào?"
      },
      opts: [
        { en: "Select the communication technology, such as chat and video tools, and ask each group to adopt it.", vi: "Chọn công nghệ giao tiếp như công cụ chat và video, rồi yêu cầu mỗi nhóm sử dụng." },
        { en: "Publish a standard weekly status report template and ask the stakeholders to review it.", vi: "Công bố mẫu báo cáo tình hình hằng tuần chuẩn và đề nghị các bên liên quan xem xét." },
        { en: "Calculate the number of communication channels and assign a spokesperson to each channel.", vi: "Tính số kênh giao tiếp và chỉ định một người phát ngôn cho mỗi kênh." },
        { en: "Use the stakeholder register to analyse each group's information needs, preferred formats and timing.", vi: "Dùng sổ đăng ký bên liên quan để phân tích nhu cầu thông tin, định dạng ưa thích và thời điểm của từng nhóm." }
      ],
      a: 3,
      exp: "Đáp án đúng: lập kế hoạch quản lý giao tiếp (Plan Communications Management) bắt đầu bằng phân tích yêu cầu giao tiếp từ sổ đăng ký bên liên quan: ai cần thông tin gì, khi nào, định dạng nào. Chọn công nghệ trước khi biết nhu cầu là làm sai thứ tự. Mẫu báo cáo chuẩn áp đặt giải pháp cho mọi nhóm mà chưa phân tích. Tính số kênh giao tiếp chỉ cho biết mức độ phức tạp, không cho biết nhu cầu thông tin."
    },
    {
      id: "R142", domain: "people", area: "communications", topic: "Giám sát hiệu quả giao tiếp",
      q: {
        en: "Midway through a predictive project, several stakeholders say the monthly performance reports are rarely read and do not help their decisions. What should you do?",
        vi: "Giữa chừng một dự án theo hướng dự đoán, nhiều bên liên quan nói báo cáo hiệu suất hằng tháng hiếm khi được đọc và không giúp họ ra quyết định. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Continue sending the reports as they are required by the approved communications management plan.", vi: "Tiếp tục gửi báo cáo vì kế hoạch quản lý giao tiếp đã duyệt yêu cầu như vậy." },
        { en: "Ask what stakeholders need, assess communication effectiveness, then update the plan and the reports.", vi: "Hỏi các bên cần gì, đánh giá hiệu quả giao tiếp, rồi cập nhật kế hoạch và báo cáo." },
        { en: "Ask the PMO to issue a reminder that all stakeholders must read the monthly reports in full.", vi: "Nhờ PMO gửi nhắc nhở rằng mọi bên liên quan phải đọc đầy đủ báo cáo hằng tháng." },
        { en: "Increase the report frequency to weekly so that stakeholders become more familiar with the contents.", vi: "Tăng tần suất báo cáo lên hằng tuần để các bên quen hơn với nội dung." }
      ],
      a: 1,
      exp: "Đáp án đúng: giám sát giao tiếp (Monitor Communications) nhằm đảm bảo nhu cầu thông tin được đáp ứng; khi phản hồi cho thấy kém hiệu quả thì thu thập nhu cầu, đánh giá và cập nhật kế hoạch cùng báo cáo. Tiếp tục gửi chỉ vì kế hoạch quy định là bỏ qua mục đích của giao tiếp. Nhắc nhở bắt buộc đọc là ép buộc, không làm báo cáo hữu ích hơn. Tăng tần suất làm lượng thông tin không được đọc tăng thêm."
    },
    {
      id: "P112", domain: "people", area: "resource", topic: "Hệ thống khen thưởng nhóm",
      q: {
        en: "In a Scrum team, a bonus scheme pays each developer according to the number of tickets he or she personally closes. Members have stopped helping one another and shared stories are left unfinished. What should the project manager do?",
        vi: "Trong một nhóm Scrum, chế độ thưởng trả cho từng lập trình viên theo số ticket cá nhân đóng được. Các thành viên ngừng giúp nhau và các user story chung bị bỏ dở. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Publish a stricter weekly ranking of tickets closed per person so that slower members feel pressure to speed up.", vi: "Công bố bảng xếp hạng ticket đóng theo từng người mỗi tuần, chặt chẽ hơn, để người chậm cảm thấy áp lực phải nhanh lên." },
        { en: "Work with management to add team-based recognition tied to shared sprint outcomes, while keeping individual feedback.", vi: "Phối hợp với ban quản lý bổ sung ghi nhận theo nhóm gắn với kết quả sprint chung, đồng thời vẫn phản hồi cá nhân." },
        { en: "Stop all forms of recognition for the rest of the project so that nobody can feel unfairly treated by the scheme.", vi: "Dừng mọi hình thức ghi nhận trong phần còn lại của dự án để không ai cảm thấy bị đối xử bất công bởi chế độ này." },
        { en: "Ask the helpful members to keep assisting others quietly while the bonus rules stay exactly as they are today.", vi: "Đề nghị những người hay giúp đỡ cứ lặng lẽ tiếp tục hỗ trợ đồng đội trong khi quy tắc thưởng giữ nguyên như hiện nay." }
      ],
      a: 1,
      exp: "Đáp án đúng: hệ thống khen thưởng phải củng cố hành vi mong muốn; với nhóm agile cần kết hợp ghi nhận theo nhóm gắn với mục tiêu sprint và phản hồi cá nhân. Xếp hạng cá nhân chặt hơn càng làm tăng cạnh tranh và giảm hợp tác. Bỏ hết ghi nhận làm mất động lực của tất cả. Để người tốt tự âm thầm gánh vác không sửa nguyên nhân gốc là cơ chế thưởng khuyến khích sai hành vi."
    },
    {
      id: "P113", domain: "people", area: "resource", topic: "Hòa nhập thành viên mới",
      q: {
        en: "Halfway through a release, a new developer joins an established Scrum team. In the first sprint she asks many questions and the team's velocity drops slightly. What is the BEST way to handle this?",
        vi: "Giữa chừng một đợt phát hành, một lập trình viên mới gia nhập nhóm Scrum đã ổn định. Trong sprint đầu cô hỏi rất nhiều và velocity của nhóm giảm nhẹ. Cách xử lý tốt nhất là gì?"
      },
      opts: [
        { en: "Let her learn alone from the backlog and documents so that the sprint work of the others is not interrupted.", vi: "Để cô tự học từ backlog và tài liệu để công việc sprint của những người khác không bị gián đoạn." },
        { en: "Give her the most critical stories at once so that the team can recover its previous velocity as quickly as possible.", vi: "Giao ngay cho cô những story quan trọng nhất để nhóm nhanh chóng lấy lại velocity trước đây." },
        { en: "Keep her out of the sprint until the next release so that the current plan and commitments stay completely undisturbed.", vi: "Giữ cô ngoài sprint đến đợt phát hành sau để kế hoạch và cam kết hiện tại hoàn toàn không bị xáo trộn." },
        { en: "Pair her with an experienced member, share the working agreements, and accept a short-term dip in velocity.", vi: "Ghép cô với một thành viên có kinh nghiệm, chia sẻ các thỏa thuận làm việc và chấp nhận velocity giảm ngắn hạn." }
      ],
      a: 3,
      exp: "Đáp án đúng: thành viên mới cần được hòa nhập có chủ đích (kèm cặp, chia sẻ working agreement), và nhóm nên chấp nhận hiệu suất giảm tạm thời trước khi tăng lại. Để cô tự học làm chậm quá trình và gây cô lập. Giao ngay việc quan trọng nhất khi chưa hiểu bối cảnh làm tăng rủi ro chất lượng. Giữ cô ngoài sprint lãng phí năng lực và không giúp cô học."
    },
    {
      id: "P114", domain: "people", area: "resource", topic: "Người giỏi nhưng gây bất hòa",
      q: {
        en: "A very productive developer regularly belittles teammates during code reviews, and two members have asked not to work with him. His output is the highest on the team. What should the project manager do FIRST?",
        vi: "Một lập trình viên năng suất rất cao thường xuyên hạ thấp đồng đội trong các buổi review code và hai thành viên xin không làm việc cùng anh ta. Sản lượng của anh ta cao nhất nhóm. Quản lý dự án nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Give him specific private feedback on the behaviour and its impact, referring to the team's agreed ground rules.", vi: "Góp ý riêng, cụ thể với anh ta về hành vi và tác động, dựa trên quy tắc làm việc nhóm đã thống nhất." },
        { en: "Tolerate the behaviour because his output is critical, and tell the others that they need a thicker skin.", vi: "Chấp nhận hành vi này vì sản lượng của anh ta rất quan trọng và bảo những người khác phải chịu đựng tốt hơn." },
        { en: "Report him to HR immediately and request his removal without first discussing the behaviour with him directly.", vi: "Báo ngay cho bộ phận nhân sự và đề nghị loại anh ta mà không trao đổi trực tiếp về hành vi trước." },
        { en: "Call out the behaviour in the next team meeting so that peer pressure corrects it quickly in front of everyone.", vi: "Nêu thẳng hành vi trong buổi họp nhóm tới để áp lực từ đồng nghiệp sửa nhanh ngay trước mặt mọi người." }
      ],
      a: 0,
      exp: "Đáp án đúng: hành vi gây hại phải được xử lý trực tiếp, riêng tư và dựa trên sự kiện cùng quy tắc nhóm; leo thang chỉ khi góp ý không hiệu quả. Dung túng làm hỏng tinh thần và khiến người khác rời đi. Báo nhân sự và đề nghị loại ngay là leo thang quá sớm, bỏ qua bước trao đổi trực tiếp. Phê bình công khai gây xấu hổ, làm anh ta phòng thủ và phản tác dụng."
    },
    {
      id: "P115", domain: "people", area: "resource", topic: "Nhóm ổn định, tránh đa nhiệm",
      q: {
        en: "Four members of a Scrum team are also assigned to two other teams and attend only half of the team events. Sprint goals keep slipping because of constant context switching. What should the project manager do?",
        vi: "Bốn thành viên của một nhóm Scrum còn được phân công cho hai nhóm khác và chỉ dự một nửa các sự kiện của nhóm. Mục tiêu sprint liên tục trượt vì phải chuyển đổi ngữ cảnh liên tục. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Ask the four members to work extra hours so that all of their commitments to the different teams are met.", vi: "Yêu cầu bốn thành viên làm thêm giờ để đáp ứng đầy đủ các cam kết với những nhóm khác nhau." },
        { en: "Add a large buffer to every estimate and carry on, since context switching is a normal cost of shared people.", vi: "Thêm khoảng đệm lớn vào mọi ước tính và tiếp tục, vì chuyển đổi ngữ cảnh là chi phí bình thường của nhân sự dùng chung." },
        { en: "Show managers the lost throughput data and negotiate stable team membership with dedicated capacity for the key members.", vi: "Cho các quản lý thấy dữ liệu năng suất bị mất và thương lượng thành viên nhóm ổn định, dành thời gian chuyên trách cho người chủ chốt." },
        { en: "Replace the shared members at once with new hires, because people who work on several teams cannot be productive in any team.", vi: "Thay ngay những thành viên dùng chung bằng nhân sự mới, vì người làm cho nhiều nhóm không thể hiệu quả ở nhóm nào." }
      ],
      a: 2,
      exp: "Đáp án đúng: dùng dữ liệu cụ thể để thương lượng nhóm ổn định (stable team) với thời gian chuyên trách, vì đa nhiệm làm giảm năng suất rõ rệt. Làm thêm giờ che giấu vấn đề và gây kiệt sức. Thêm đệm lớn chấp nhận nguyên nhân gốc thay vì xử lý nó. Thay người ngay lập tức tốn kém, mất tri thức và không cần thiết khi vấn đề nằm ở cách phân bổ."
    },
    {
      id: "P116", domain: "people", area: "resource", topic: "Kèm cặp thành viên mới vào nghề",
      q: {
        en: "A junior tester on a Scrum team often misses edge cases in acceptance tests. The senior members are busy and tempted to simply redo her work. What is the MOST appropriate action?",
        vi: "Một tester mới vào nghề trong nhóm Scrum thường bỏ sót các trường hợp biên khi kiểm thử nghiệm thu. Các thành viên cấp cao bận và muốn làm lại phần việc của cô. Hành động phù hợp nhất là gì?"
      },
      opts: [
        { en: "Have senior members quietly redo her tests each sprint so that quality stays high and she feels no pressure.", vi: "Để các thành viên cấp cao âm thầm làm lại bài kiểm thử của cô mỗi sprint để chất lượng luôn cao và cô không bị áp lực." },
        { en: "Move her to administrative tasks until she has enough experience to be trusted with real acceptance testing.", vi: "Chuyển cô sang việc hành chính cho đến khi có đủ kinh nghiệm để được tin tưởng làm kiểm thử nghiệm thu thực sự." },
        { en: "Send her on a single external course and expect her results to improve without any further follow-up or support.", vi: "Cho cô đi một khóa học bên ngoài duy nhất và kỳ vọng kết quả tự cải thiện mà không có theo dõi hay hỗ trợ thêm." },
        { en: "Assign a mentor, give her checklists and regular feedback sessions, and review her progress as skills grow.", vi: "Phân công người kèm cặp, cung cấp checklist và các buổi phản hồi định kỳ, rồi rà soát tiến bộ khi kỹ năng tăng lên." }
      ],
      a: 3,
      exp: "Đáp án đúng: kèm cặp (mentoring/coaching) kết hợp công cụ và phản hồi đều đặn giúp phát triển năng lực bền vững. Làm lại thay cô che giấu vấn đề và không giúp cô tiến bộ. Chuyển sang việc hành chính lãng phí và làm giảm động lực. Một khóa học đơn lẻ không theo dõi hiếm khi tạo thay đổi hành vi lâu dài."
    },
    {
      id: "P117", domain: "people", area: "resource", topic: "Kỹ năng hình chữ T",
      q: {
        en: "In a cross-functional agile team, the only tester has a growing queue of finished stories while developers wait for feedback and start new work. What should the project manager encourage?",
        vi: "Trong nhóm agile đa chức năng, tester duy nhất có hàng đợi story đã xong ngày càng dài trong khi lập trình viên chờ phản hồi rồi bắt đầu việc mới. Quản lý dự án nên khuyến khích điều gì?"
      },
      opts: [
        { en: "Hire two more dedicated testers immediately so that every skill area keeps its own specialist and its own queue.", vi: "Tuyển ngay thêm hai tester chuyên trách để mỗi mảng kỹ năng có chuyên gia và hàng đợi riêng." },
        { en: "Ask developers to stop starting new stories and wait until the tester has cleared the entire queue of finished work.", vi: "Yêu cầu lập trình viên ngừng bắt đầu story mới và chờ đến khi tester xử lý hết hàng đợi công việc đã xong." },
        { en: "Have developers learn testing skills and share testing tasks, building broader T-shaped capabilities across the team.", vi: "Để lập trình viên học kỹ năng kiểm thử và chia sẻ việc test, xây dựng năng lực rộng hơn kiểu chữ T trong nhóm." },
        { en: "Move the tester into a separate QA group that serves several teams through a shared service with its own backlog.", vi: "Chuyển tester sang nhóm QA riêng phục vụ nhiều nhóm theo mô hình dịch vụ dùng chung với backlog riêng." }
      ],
      a: 2,
      exp: "Đáp án đúng: nhóm agile đa chức năng giảm điểm nghẽn bằng cách các thành viên học thêm kỹ năng liền kề (T-shaped) và chia sẻ việc. Thuê thêm tester ngay làm tăng chi phí mà chưa thử cách tận dụng năng lực sẵn có. Cho lập trình viên ngồi chờ lãng phí năng lực và không giải quyết điểm nghẽn. Tách QA riêng quay lại mô hình silo, làm tăng bàn giao và chờ đợi."
    },
    {
      id: "P118", domain: "people", area: "resource", topic: "Trí tuệ cảm xúc",
      q: {
        en: "During daily stand-ups, a normally engaged team member has become silent and recently snapped at a colleague. The sprint is on track. What should the project manager do?",
        vi: "Trong các buổi daily stand-up, một thành viên vốn nhiệt tình bỗng im lặng và gần đây còn gắt gỏng với đồng nghiệp. Sprint vẫn đúng tiến độ. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Record the behaviour as a performance problem and begin formal disciplinary steps to protect the team's morale.", vi: "Ghi nhận hành vi này là vấn đề hiệu suất và bắt đầu thủ tục kỷ luật chính thức để bảo vệ tinh thần nhóm." },
        { en: "Check in privately and with empathy, listening to understand what lies behind the change before drawing conclusions.", vi: "Trao đổi riêng, đồng cảm, lắng nghe để hiểu điều gì đứng sau sự thay đổi trước khi đưa ra kết luận." },
        { en: "Leave it alone because personal matters are outside the scope of the project as long as the sprint stays on track.", vi: "Bỏ qua vì chuyện cá nhân nằm ngoài phạm vi dự án chừng nào sprint vẫn đúng tiến độ." },
        { en: "Ask the other members to avoid him for a while until his mood settles and the daily meetings feel normal again.", vi: "Đề nghị các thành viên khác tránh tiếp xúc với anh một thời gian cho đến khi tâm trạng ổn và buổi họp trở lại bình thường." }
      ],
      a: 1,
      exp: "Đáp án đúng: trí tuệ cảm xúc (nhận biết cảm xúc, đồng cảm, lắng nghe) giúp PM phát hiện sớm vấn đề của con người trước khi ảnh hưởng đến kết quả. Kỷ luật ngay khi chưa tìm hiểu là vội vàng và thiếu công bằng. Bỏ qua vì sprint vẫn ổn là phản ứng thụ động, bỏ lỡ cơ hội can thiệp sớm. Bảo mọi người tránh anh ta gây cô lập và làm tình hình xấu hơn."
    },
    {
      id: "P119", domain: "people", area: "resource", topic: "Nhà thầu trong nhóm",
      q: {
        en: "Two contractors on a Scrum team are not invited to the team chat channel or celebrations, and they have begun sharing less information in meetings. What should the project manager do?",
        vi: "Hai nhà thầu trong nhóm Scrum không được mời vào kênh chat và các buổi ăn mừng của nhóm, và họ bắt đầu chia sẻ ít thông tin hơn trong cuộc họp. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Include them in team events, channels and recognition as full members, within the limits of their contract terms.", vi: "Đưa họ vào sự kiện, kênh trao đổi và ghi nhận của nhóm như thành viên đầy đủ, trong giới hạn điều khoản hợp đồng của họ." },
        { en: "Keep them separate, since their contracts only require deliverables and social inclusion is not part of the agreement.", vi: "Giữ họ tách riêng, vì hợp đồng chỉ yêu cầu sản phẩm bàn giao và việc hòa nhập xã hội không nằm trong thỏa thuận." },
        { en: "Ask the contracting company's manager to boost their morale and report back about their level of engagement.", vi: "Đề nghị quản lý công ty nhà thầu nâng cao tinh thần của họ và báo cáo lại mức độ gắn kết." },
        { en: "Limit the information they receive, because contractors may leave soon and could take project knowledge with them.", vi: "Hạn chế thông tin họ nhận được, vì nhà thầu có thể sớm rời đi và mang theo tri thức dự án." }
      ],
      a: 0,
      exp: "Đáp án đúng: nhà thầu làm việc trong nhóm cần được đối xử như một phần của nhóm (giao tiếp, nghi thức, ghi nhận), nhưng vẫn tôn trọng điều khoản hợp đồng. Giữ tách riêng làm giảm cộng tác và chất lượng. Nhờ quản lý công ty nhà thầu nâng tinh thần là đẩy trách nhiệm lãnh đạo nhóm khỏi PM. Hạn chế thông tin làm họ càng ít đóng góp và gây mất lòng tin."
    },
    {
      id: "P120", domain: "people", area: "resource", topic: "Làm việc theo cặp (pairing)",
      q: {
        en: "An agile coach suggests pair programming. Two senior developers refuse, claiming it halves productivity. The team is open to trying new practices if they are shown evidence. What should the project manager do?",
        vi: "Một agile coach đề xuất lập trình theo cặp. Hai lập trình viên cấp cao từ chối vì cho rằng nó làm giảm một nửa năng suất. Nhóm sẵn lòng thử thực hành mới nếu có bằng chứng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Require pairing for everyone from the next sprint because it is a recognised agile practice with proven benefits.", vi: "Bắt buộc mọi người làm theo cặp từ sprint tới vì đây là thực hành agile được công nhận và có lợi ích đã được chứng minh." },
        { en: "Run a time-boxed experiment, track defects and flow, and let the team decide from the results at the retrospective.", vi: "Chạy một thử nghiệm có giới hạn thời gian, theo dõi lỗi và luồng công việc, rồi để nhóm quyết định dựa trên kết quả ở retrospective." },
        { en: "Drop the idea completely, since two experienced members object and a forced practice would damage team harmony.", vi: "Bỏ hẳn ý tưởng, vì hai thành viên giàu kinh nghiệm phản đối và áp đặt sẽ làm tổn hại sự hòa hợp của nhóm." },
        { en: "Exempt the two seniors permanently and require pairing only for juniors so that nobody senior feels pressured.", vi: "Miễn vĩnh viễn cho hai người cấp cao và chỉ bắt buộc các thành viên mới vào nghề để không ai cấp cao thấy bị ép." }
      ],
      a: 1,
      exp: "Đáp án đúng: thử nghiệm có giới hạn thời gian với số liệu rồi để nhóm tự đánh giá khi retrospective phù hợp với tinh thần kiểm tra và thích nghi (inspect and adapt) và tôn trọng quyền tự tổ chức. Bắt buộc ngay là áp đặt, gây kháng cự. Bỏ hẳn khi chưa có dữ liệu bỏ lỡ cơ hội cải tiến. Miễn trừ vĩnh viễn cho người cấp cao tạo bất công và làm mất cơ hội chia sẻ tri thức."
    },
    {
      id: "P121", domain: "people", area: "resource", topic: "Lý thuyết X và Y",
      q: {
        en: "A project manager checks every task of a team of experienced engineers each morning and requires written justification for small decisions. Morale and initiative are falling. Which approach is MOST appropriate?",
        vi: "Một quản lý dự án kiểm tra từng công việc của nhóm kỹ sư giàu kinh nghiệm mỗi sáng và yêu cầu giải trình bằng văn bản cho cả quyết định nhỏ. Tinh thần và sự chủ động đang giảm. Cách tiếp cận phù hợp nhất là gì?"
      },
      opts: [
        { en: "Assume members are self-motivated, agree on goals with them, give autonomy over how to work, and remove obstacles.", vi: "Giả định thành viên tự có động lực, thống nhất mục tiêu với họ, trao quyền tự chủ về cách làm và gỡ bỏ trở ngại." },
        { en: "Increase supervision further, since people generally dislike work and perform only when closely directed and controlled.", vi: "Tăng giám sát hơn nữa, vì con người nhìn chung không thích làm việc và chỉ làm tốt khi được chỉ đạo và kiểm soát sát." },
        { en: "Introduce financial penalties for every missed deadline so that engineers take their commitments more seriously.", vi: "Áp dụng phạt tài chính cho mỗi hạn chót bị trễ để các kỹ sư coi trọng cam kết của mình hơn." },
        { en: "Replace the morning checks with a weekly written report that the project manager must approve for each activity.", vi: "Thay các lần kiểm tra buổi sáng bằng báo cáo viết hằng tuần mà quản lý dự án phải duyệt cho từng hoạt động." }
      ],
      a: 0,
      exp: "Đáp án đúng: theo Lý thuyết Y của McGregor, người có chuyên môn tự định hướng khi được giao mục tiêu rõ và quyền tự chủ; PM đóng vai trò hỗ trợ. Tăng giám sát là Lý thuyết X, làm giảm thêm động lực. Phạt tài chính tạo sợ hãi và khuyến khích che giấu vấn đề. Báo cáo viết cần duyệt vẫn là kiểm soát chặt, chỉ đổi hình thức."
    },
    {
      id: "P122", domain: "people", area: "resource", topic: "Kế hoạch phát triển cá nhân",
      q: {
        en: "A strong test engineer asks how she can grow. The project will need test automation skills in three months, and the training budget is limited. What is the BEST response?",
        vi: "Một kỹ sư kiểm thử giỏi hỏi cô có thể phát triển thế nào. Dự án sẽ cần kỹ năng tự động hóa kiểm thử sau ba tháng và ngân sách đào tạo hạn chế. Phản hồi tốt nhất là gì?"
      },
      opts: [
        { en: "Explain that career development belongs to the functional manager and the project cannot be involved in it.", vi: "Giải thích rằng phát triển nghề nghiệp thuộc về quản lý chức năng và dự án không thể tham gia." },
        { en: "Promise her a promotion at the end of the project so that she stays motivated until all work is delivered.", vi: "Hứa thăng chức cho cô khi kết thúc dự án để cô giữ được động lực cho đến khi giao hết công việc." },
        { en: "Send her to every available course regardless of cost or project needs so that she feels fully invested in by the whole team.", vi: "Cho cô đi mọi khóa học hiện có bất kể chi phí hay nhu cầu dự án để cô cảm thấy được cả nhóm đầu tư đầy đủ." },
        { en: "Agree an individual development plan linked to upcoming project needs, mixing targeted training with hands-on practice.", vi: "Thống nhất kế hoạch phát triển cá nhân gắn với nhu cầu dự án sắp tới, kết hợp đào tạo có mục tiêu với thực hành." }
      ],
      a: 3,
      exp: "Đáp án đúng: kế hoạch phát triển cá nhân gắn với nhu cầu dự án vừa tạo động lực vừa lấp khoảng trống kỹ năng, trong ngân sách hạn chế nhờ kết hợp học qua thực hành. Đẩy hết cho quản lý chức năng bỏ lỡ trách nhiệm phát triển đội ngũ của PM. Hứa thăng chức khi không có thẩm quyền là thiếu trung thực. Cho học mọi thứ lãng phí ngân sách và không bám nhu cầu."
    },
    {
      id: "P123", domain: "people", area: "resource", topic: "Đánh giá hiệu suất nhóm",
      q: {
        en: "Four months into a predictive project, the project manager wants to assess how effective the team has become. Which approach is MOST appropriate?",
        vi: "Bốn tháng sau khi dự án theo hướng dự đoán bắt đầu, quản lý dự án muốn đánh giá nhóm đã hiệu quả đến mức nào. Cách tiếp cận phù hợp nhất là gì?"
      },
      opts: [
        { en: "Compare the total hours each member has logged and reward those with the highest number of weekly hours.", vi: "So sánh tổng số giờ mỗi thành viên đã ghi nhận và thưởng cho những người có số giờ mỗi tuần cao nhất." },
        { en: "Count the status reports and documents the team has submitted and treat a higher count as higher effectiveness.", vi: "Đếm số báo cáo và tài liệu nhóm đã nộp và coi số lượng nhiều hơn là hiệu quả cao hơn." },
        { en: "Evaluate improvements in skills, trust and cohesion, staff turnover and delivery results against the plan.", vi: "Đánh giá mức cải thiện kỹ năng, sự tin cậy và gắn kết, tỷ lệ thay đổi nhân sự và kết quả giao hàng so với kế hoạch." },
        { en: "Ask the sponsor to rank the team against other teams in the organisation, since outsiders judge more objectively.", vi: "Nhờ nhà tài trợ xếp hạng nhóm so với các nhóm khác trong tổ chức, vì người ngoài đánh giá khách quan hơn." }
      ],
      a: 2,
      exp: "Đáp án đúng: hiệu suất nhóm được đo bằng các chỉ số như cải thiện kỹ năng, tinh thần gắn kết, tỷ lệ nghỉ việc và kết quả giao hàng. Số giờ làm không phản ánh giá trị tạo ra. Đếm báo cáo đo hoạt động chứ không đo hiệu quả. Xếp hạng bởi người ngoài thiếu bối cảnh của nhóm và dễ gây cạnh tranh không lành mạnh."
    },
    {
      id: "P124", domain: "people", area: "resource", topic: "Nhóm hợp nhất sau sáp nhập",
      q: {
        en: "After an acquisition, a project team combines staff from two former competitors. They use different methods and sit in separate camps, and handoffs between them often fail. What should the project manager do?",
        vi: "Sau một thương vụ mua lại, nhóm dự án gồm nhân sự của hai đối thủ cũ. Họ dùng phương pháp khác nhau, ngồi thành hai phe riêng và các bàn giao giữa họ thường thất bại. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Let each group keep its own methods and combine their results only when the final deliverable is assembled.", vi: "Để mỗi nhóm giữ phương pháp riêng và chỉ ghép kết quả khi lắp ráp sản phẩm bàn giao cuối cùng." },
        { en: "Replace the members of one former company with new external people so that a single dominant culture can quickly be established.", vi: "Thay các thành viên của một công ty cũ bằng người bên ngoài mới để nhanh chóng thiết lập một văn hóa thống trị duy nhất." },
        { en: "Ask the sponsor to declare one company's method mandatory so that the debate about ways of working ends.", vi: "Đề nghị nhà tài trợ tuyên bố bắt buộc phương pháp của một công ty để chấm dứt tranh luận về cách làm việc." },
        { en: "Facilitate joint working agreements, mix assignments across both groups, and set shared goals with common success measures.", vi: "Điều phối các thỏa thuận làm việc chung, trộn phân công giữa hai nhóm và đặt mục tiêu chung với thước đo thành công chung." }
      ],
      a: 3,
      exp: "Đáp án đúng: xây dựng một nhóm thống nhất cần thỏa thuận làm việc chung, phân công đan xen và mục tiêu chung. Để hai nhóm độc lập giữ nguyên các rào cản và rủi ro tích hợp cuối cùng. Thay người của một phía là cực đoan, tốn kém và mất tri thức. Nhờ nhà tài trợ áp đặt một phương pháp tạo cảm giác thắng thua và kháng cự thay vì cộng tác."
    },
    {
      id: "R146", domain: "process", area: "resource", topic: "Cơ cấu phân chia nguồn lực (RBS)",
      q: {
        en: "While planning resources, a project manager wants a hierarchical chart that organises needed labour, equipment and materials by category and type to support estimating and monitoring. Which artifact should be used?",
        vi: "Khi lập kế hoạch nguồn lực, quản lý dự án muốn có biểu đồ phân cấp tổ chức nhân lực, thiết bị và vật tư cần dùng theo nhóm và loại để hỗ trợ ước tính và theo dõi. Nên dùng công cụ nào?"
      },
      opts: [
        { en: "A work breakdown structure, which decomposes the project deliverables into progressively smaller work packages.", vi: "Cơ cấu phân chia công việc (WBS), phân rã sản phẩm bàn giao thành các gói công việc nhỏ dần." },
        { en: "A resource breakdown structure, which lists resources hierarchically by category and type for planning and reporting.", vi: "Cơ cấu phân chia nguồn lực (RBS), liệt kê nguồn lực theo phân cấp nhóm và loại để lập kế hoạch và báo cáo." },
        { en: "An organisational breakdown structure, which shows departments and units and the work packages each is responsible for.", vi: "Cơ cấu phân chia tổ chức (OBS), thể hiện các phòng ban, đơn vị và gói công việc mà mỗi nơi chịu trách nhiệm." },
        { en: "A resource histogram, which shows the hours of each resource planned across the periods of the schedule.", vi: "Biểu đồ cột nguồn lực (histogram), thể hiện số giờ của từng nguồn lực dự kiến qua các giai đoạn của lịch." }
      ],
      a: 1,
      exp: "Đáp án đúng: RBS là cấu trúc phân cấp nguồn lực theo nhóm và loại (nhân lực, thiết bị, vật tư), hỗ trợ ước tính và theo dõi. WBS phân rã sản phẩm bàn giao chứ không phân cấp nguồn lực. OBS tổ chức theo đơn vị quản lý và trách nhiệm. Histogram nguồn lực chỉ cho thấy mức sử dụng theo thời gian, không phải cây phân cấp theo loại."
    },
    {
      id: "R147", domain: "process", area: "resource", topic: "Ước tính nguồn lực từ dưới lên",
      q: {
        en: "A project has detailed activity definitions, and the activity owners are available to provide input. The project manager needs the MOST accurate resource requirements for a large work package. Which technique fits best?",
        vi: "Một dự án đã có định nghĩa hoạt động chi tiết và các chủ hoạt động sẵn sàng cung cấp thông tin. Quản lý dự án cần yêu cầu nguồn lực chính xác nhất cho một gói công việc lớn. Kỹ thuật nào phù hợp nhất?"
      },
      opts: [
        { en: "Analogous estimating, using the resources consumed by a similar earlier work package as the starting point.", vi: "Ước tính tương tự, dùng nguồn lực đã tiêu thụ ở một gói công việc tương tự trước đây làm điểm xuất phát." },
        { en: "Parametric estimating, multiplying a standard rate per unit of work by the estimated quantity of work.", vi: "Ước tính theo tham số, nhân định mức chuẩn trên mỗi đơn vị công việc với khối lượng công việc ước tính." },
        { en: "Bottom-up estimating, estimating each activity's resources and then rolling them up to the work package level.", vi: "Ước tính từ dưới lên, ước tính nguồn lực từng hoạt động rồi cộng dồn lên cấp gói công việc." },
        { en: "Top-down allocation, dividing the sponsor's overall resource limit across work packages in proportion to size.", vi: "Phân bổ từ trên xuống, chia hạn mức nguồn lực tổng của nhà tài trợ cho các gói công việc theo tỷ lệ quy mô." }
      ],
      a: 2,
      exp: "Đáp án đúng: ước tính từ dưới lên (bottom-up) chính xác nhất khi hoạt động đã được xác định chi tiết, vì ước tính ở mức nhỏ nhất rồi cộng dồn. Ước tính tương tự nhanh nhưng kém chính xác nhất. Ước tính tham số phụ thuộc định mức và dữ liệu lịch sử, không phản ánh chi tiết từng hoạt động. Phân bổ từ trên xuống chỉ chia hạn mức có sẵn, không phải ước tính nhu cầu thực."
    },
    {
      id: "R148", domain: "process", area: "resource", topic: "Lịch nguồn lực",
      q: {
        en: "The schedule has a specialist engineer working full-time on an activity in a week when she will be on approved leave and a public holiday falls. What should the project manager do?",
        vi: "Lịch dự án xếp một kỹ sư chuyên gia làm toàn thời gian cho một hoạt động trong tuần cô nghỉ phép đã duyệt và có một ngày lễ. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Record her availability in the resource calendar and rerun the schedule so that the dates reflect when she can work.", vi: "Ghi lịch sẵn sàng của cô vào lịch nguồn lực và chạy lại lịch để các ngày phản ánh thời điểm cô có thể làm việc." },
        { en: "Crash the activity by adding overtime for the other engineers so that the original dates are kept without change.", vi: "Nén hoạt động bằng cách thêm giờ làm cho các kỹ sư khác để giữ nguyên các ngày ban đầu mà không đổi gì." },
        { en: "Ask her to postpone the approved leave so that the schedule does not need to be recalculated for this activity.", vi: "Yêu cầu cô hoãn kỳ nghỉ phép đã duyệt để không phải tính lại lịch cho hoạt động này." },
        { en: "Use some of the total float on the activity and leave the schedule as it is, without checking its resource loading.", vi: "Dùng một phần độ trễ tổng (total float) của hoạt động và giữ nguyên lịch, không kiểm tra mức tải nguồn lực." }
      ],
      a: 0,
      exp: "Đáp án đúng: lịch nguồn lực (resource calendar) ghi thời gian có mặt thực tế của từng nguồn lực, nên cần cập nhật và tính lại lịch để ngày tháng thực tế. Nén bằng làm thêm giờ là phản ứng vội vàng khi chưa phân tích và tăng chi phí, rủi ro. Yêu cầu hủy nghỉ phép đã duyệt là thiếu tôn trọng nhân sự. Chỉ dùng float mà không xem xét nguồn lực bỏ qua ràng buộc thực tế."
    },
    {
      id: "B22", domain: "business", area: "resource", topic: "Giấy phép lao động nhân sự nước ngoài",
      q: {
        en: "A specialist from another country must work on site for six months. A team lead suggests she enter on a tourist visa to save lead time. What should the project manager do?",
        vi: "Một chuyên gia từ nước khác phải làm việc tại chỗ sáu tháng. Một trưởng nhóm đề xuất cô nhập cảnh bằng visa du lịch để tiết kiệm thời gian chuẩn bị. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Check immigration and work-permit rules with legal and HR, and build the approval lead time into the resource plan.", vi: "Kiểm tra quy định nhập cư và giấy phép lao động với bộ phận pháp lý và nhân sự, đưa thời gian chờ duyệt vào kế hoạch nguồn lực." },
        { en: "Accept the tourist visa because the stay is short and the authorities rarely check visitors working on private sites.", vi: "Chấp nhận visa du lịch vì thời gian ở ngắn và cơ quan chức năng hiếm khi kiểm tra khách làm việc tại địa điểm tư nhân." },
        { en: "Engage her as an unpaid consultant so that employment and work-permit rules are not triggered by the arrangement.", vi: "Thuê cô làm tư vấn không lương để các quy định về lao động và giấy phép lao động không bị áp dụng." },
        { en: "Let the specialist choose and pay for the permit herself, since immigration status is a personal responsibility.", vi: "Để chuyên gia tự chọn và tự trả phí giấy phép, vì tình trạng nhập cư là trách nhiệm cá nhân." }
      ],
      a: 0,
      exp: "Đáp án đúng: PM phải bảo đảm tuân thủ pháp luật lao động và nhập cư, xác nhận với bộ phận pháp lý và đưa thời gian xin giấy phép vào kế hoạch. Dùng visa du lịch là vi phạm pháp luật dù ít bị kiểm tra, gây rủi ro pháp lý cho dự án. Thuê tư vấn không lương là lách quy định. Đẩy trách nhiệm cho cá nhân bỏ qua nghĩa vụ tuân thủ của tổ chức."
    },
    {
      id: "P125", domain: "process", area: "integration", topic: "Cam kết ngày giao khi dữ liệu còn ít",
      q: {
        en: "A sponsor asks the Scrum team to commit now to a fixed release date for the full 120-story backlog. The team has completed only two sprints and its velocity is still unstable. What should the project manager do?",
        vi: "Nhà tài trợ yêu cầu nhóm Scrum cam kết ngay ngày phát hành cố định cho toàn bộ backlog 120 story. Nhóm mới hoàn thành hai sprint và velocity còn chưa ổn định. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Commit to the date and ask the team to work harder, since the sponsor has a business need for certainty.", vi: "Cam kết ngày đó và yêu cầu nhóm làm việc chăm chỉ hơn, vì nhà tài trợ có nhu cầu kinh doanh về sự chắc chắn." },
        { en: "Refuse to give any date until every story has been estimated in detail and the velocity has proved stable.", vi: "Từ chối đưa ngày nào cho đến khi mọi story được ước tính chi tiết và velocity đã chứng tỏ ổn định." },
        { en: "Share a forecast range based on observed velocity and backlog size, and refine it every sprint as data grows.", vi: "Chia sẻ khoảng dự báo dựa trên velocity quan sát được và quy mô backlog, rồi tinh chỉnh mỗi sprint khi có thêm dữ liệu." },
        { en: "Give the date from the team's best sprint so far, which keeps the sponsor satisfied and can be changed later.", vi: "Đưa ngày dựa trên sprint tốt nhất của nhóm cho đến nay, làm hài lòng nhà tài trợ và có thể đổi sau." }
      ],
      a: 2,
      exp: "Đáp án đúng: với dữ liệu ít, cách trung thực và hợp tác là đưa khoảng dự báo dựa trên velocity và liên tục tinh chỉnh, giúp nhà tài trợ ra quyết định có thông tin. Cam kết cứng rồi ép nhóm làm thêm gây kiệt sức và rủi ro vỡ cam kết. Từ chối đưa bất kỳ ngày nào không hợp tác và bỏ qua nhu cầu của nhà tài trợ. Dùng sprint tốt nhất là lạc quan quá mức và làm sai lệch kỳ vọng."
    },
    {
      id: "P126", domain: "process", area: "integration", topic: "Chi phí chìm (sunk cost)",
      q: {
        en: "A project has spent 70 percent of its budget when a regulatory change makes the expected benefits much smaller. The sponsor wants to continue because so much money has already been spent. What should the project manager do?",
        vi: "Một dự án đã chi 70% ngân sách thì thay đổi quy định pháp luật làm lợi ích kỳ vọng nhỏ đi nhiều. Nhà tài trợ muốn tiếp tục vì đã chi quá nhiều tiền. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Continue as planned, since stopping would waste the money already spent and the benefits might still recover.", vi: "Tiếp tục như kế hoạch, vì dừng lại sẽ lãng phí số tiền đã chi và lợi ích có thể vẫn phục hồi." },
        { en: "Present the updated business case with the remaining cost versus future benefits and recommend a decision to governance.", vi: "Trình bày business case cập nhật với chi phí còn lại so với lợi ích tương lai và kiến nghị quyết định lên cơ quan quản trị." },
        { en: "Stop all work yourself immediately, because a project manager should act without delay when benefits shrink.", vi: "Tự dừng toàn bộ công việc ngay lập tức, vì quản lý dự án phải hành động không chậm trễ khi lợi ích giảm." },
        { en: "Continue but reduce testing effort to save money, so that the remaining budget is still enough for finishing the work.", vi: "Tiếp tục nhưng giảm công sức kiểm thử để tiết kiệm tiền, sao cho ngân sách còn lại vẫn đủ hoàn thành." }
      ],
      a: 1,
      exp: "Đáp án đúng: quyết định tiếp tục hay dừng phải dựa trên chi phí còn lại và lợi ích tương lai, không dựa trên chi phí chìm (sunk cost); PM cung cấp phân tích và kiến nghị cho cơ quan có thẩm quyền. Tiếp tục vì đã chi nhiều là sai lầm chi phí chìm. Tự dừng dự án vượt quá thẩm quyền của PM. Cắt giảm kiểm thử làm hại chất lượng và không giải quyết vấn đề giá trị."
    },
    {
      id: "P127", domain: "people", area: "integration", topic: "Báo tin xấu cho nhà tài trợ",
      q: {
        en: "In a release forecast based on velocity, the product owner and the project manager see that the committed launch date will slip by four weeks. The sponsor is travelling and the next steering meeting is in two weeks. What should the project manager do?",
        vi: "Trong dự báo phát hành dựa trên velocity, product owner và quản lý dự án thấy ngày ra mắt đã cam kết sẽ trễ bốn tuần. Nhà tài trợ đang đi công tác và họp ban chỉ đạo tiếp theo sau hai tuần. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Wait for the steering meeting so that the news is presented once, together with the complete recovery plan.", vi: "Chờ họp ban chỉ đạo để thông tin được trình bày một lần, cùng với kế hoạch khắc phục đầy đủ." },
        { en: "Try to recover the time quietly for one more week before telling anyone, to avoid raising an unnecessary alarm.", vi: "Lặng lẽ cố gắng lấy lại thời gian thêm một tuần rồi mới báo cho ai đó, để tránh báo động không cần thiết." },
        { en: "Tell the customer first, since they are the most affected, and let the customer inform the sponsor when it is appropriate.", vi: "Báo khách hàng trước, vì họ là bên bị ảnh hưởng nhiều nhất, và để khách hàng thông báo cho nhà tài trợ khi thấy phù hợp." },
        { en: "Inform the sponsor promptly with the facts, causes, options and a recommendation rather than waiting for the meeting.", vi: "Báo kịp thời cho nhà tài trợ với sự kiện, nguyên nhân, các phương án và kiến nghị thay vì chờ đến buổi họp." }
      ],
      a: 3,
      exp: "Đáp án đúng: tin xấu cần được báo sớm, minh bạch và kèm sự kiện, nguyên nhân, phương án và kiến nghị để nhà tài trợ kịp quyết định. Chờ hai tuần làm mất thời gian ứng phó. Che giấu để tự cứu vãn phá vỡ lòng tin khi sự thật lộ ra. Báo khách hàng trước bỏ qua đường báo cáo, làm nhà tài trợ bị động và có thể gây hiểu lầm."
    },
    {
      id: "P128", domain: "process", area: "integration", topic: "Tiếp quản dự án giữa chừng",
      q: {
        en: "You join a predictive project at the halfway point after the previous project manager left. The team is uncertain about priorities and documents are scattered across several folders. What should you do FIRST?",
        vi: "Anh/chị tham gia một dự án theo hướng dự đoán ở nửa chặng đường sau khi quản lý dự án trước rời đi. Nhóm chưa rõ ưu tiên và tài liệu nằm rải rác nhiều thư mục. Việc đầu tiên nên làm là gì?"
      },
      opts: [
        { en: "Replace the existing plan with your own template so that everything follows methods you already know well.", vi: "Thay kế hoạch hiện có bằng mẫu của riêng mình để mọi thứ theo các phương pháp anh/chị đã quen thuộc." },
        { en: "Reorganise team roles right away to establish your authority and make clear who is now leading the project.", vi: "Tổ chức lại vai trò trong nhóm ngay để khẳng định thẩm quyền và làm rõ ai đang dẫn dắt dự án." },
        { en: "Review the plan, baselines and logs, then meet the team and key stakeholders to learn status and expectations.", vi: "Xem lại kế hoạch, đường cơ sở và các nhật ký, rồi gặp nhóm và bên liên quan chủ chốt để nắm tình hình và kỳ vọng." },
        { en: "Continue current work unchanged and look closely only when issues arise, so that the team feels no disruption.", vi: "Tiếp tục công việc hiện tại không thay đổi và chỉ xem xét kỹ khi phát sinh vấn đề, để nhóm không bị xáo trộn." }
      ],
      a: 2,
      exp: "Đáp án đúng: phân tích trước khi hành động: nắm kế hoạch, đường cơ sở, nhật ký rồi gặp nhóm và bên liên quan để hiểu hiện trạng và kỳ vọng. Thay kế hoạch bằng mẫu riêng bỏ qua công việc đã được duyệt. Tổ chức lại vai trò vội vàng khi chưa hiểu nhóm gây mất lòng tin. Tiếp tục mà không xem xét là thụ động và để rủi ro tồn tại."
    },
    {
      id: "R149", domain: "process", area: "integration", topic: "Quản lý cấu hình",
      q: {
        en: "Two versions of the approved requirements specification are circulating, and the test team has executed tests against the outdated one. Which action BEST prevents this from happening again?",
        vi: "Có hai phiên bản của đặc tả yêu cầu đã duyệt đang lưu hành và nhóm kiểm thử đã chạy test theo bản lỗi thời. Hành động nào ngăn tái diễn tốt nhất?"
      },
      opts: [
        { en: "Ask team members to email everyone each time a file changes so that all copies stay in line with each other.", vi: "Yêu cầu thành viên gửi email cho mọi người mỗi khi tệp thay đổi để mọi bản sao luôn khớp nhau." },
        { en: "Delete the older versions from the shared folder by hand once a month, after checking the last modified dates on each file.", vi: "Xóa thủ công các phiên bản cũ khỏi thư mục chung mỗi tháng một lần, sau khi kiểm tra ngày sửa đổi cuối của từng tệp." },
        { en: "Hold a short daily meeting where the team confirms which version of each document is the current one in use.", vi: "Tổ chức họp ngắn hằng ngày để nhóm xác nhận phiên bản của từng tài liệu nào đang là bản hiện hành." },
        { en: "Apply configuration management with item identification, version control and access limited to the approved baseline.", vi: "Áp dụng quản lý cấu hình với nhận dạng hạng mục, kiểm soát phiên bản và quyền truy cập giới hạn theo đường cơ sở đã duyệt." }
      ],
      a: 3,
      exp: "Đáp án đúng: quản lý cấu hình (configuration management) với nhận dạng hạng mục, kiểm soát phiên bản và truy cập theo baseline giải quyết tận gốc việc dùng sai phiên bản. Email thông báo phụ thuộc kỷ luật cá nhân và dễ sót. Xóa thủ công mỗi tháng quá thưa và dễ sai. Họp hằng ngày để xác nhận phiên bản tốn thời gian và vẫn không có cơ chế kiểm soát."
    },
    {
      id: "R150", domain: "process", area: "integration", topic: "Business case",
      q: {
        en: "Before a phase gate, the project manager must verify whether the project is still justified by the original need and economic analysis. Which document should be reviewed FIRST?",
        vi: "Trước một cổng giai đoạn, quản lý dự án phải xác minh dự án còn được biện minh bởi nhu cầu ban đầu và phân tích kinh tế hay không. Nên xem tài liệu nào TRƯỚC TIÊN?"
      },
      opts: [
        { en: "The business case, which documents the need, the benefits and the cost-benefit analysis behind the investment.", vi: "Business case, ghi nhận nhu cầu, lợi ích và phân tích chi phí - lợi ích đứng sau khoản đầu tư." },
        { en: "The project charter, which replaces the business case once approved and holds the full financial analysis.", vi: "Điều lệ dự án, thay thế business case sau khi được duyệt và chứa toàn bộ phân tích tài chính." },
        { en: "The scope baseline, which contains the approved scope statement, WBS and WBS dictionary for the project.", vi: "Đường cơ sở phạm vi, gồm bản tuyên bố phạm vi đã duyệt, WBS và từ điển WBS của dự án." },
        { en: "The procurement management plan, which explains why the organisation chose to invest in the project outcome.", vi: "Kế hoạch quản lý mua sắm, giải thích vì sao tổ chức chọn đầu tư vào kết quả dự án." }
      ],
      a: 0,
      exp: "Đáp án đúng: business case ghi nhu cầu, lợi ích và phân tích kinh tế biện minh cho dự án, nên là tài liệu đối chiếu khi cần xác minh dự án còn đáng đầu tư. Điều lệ chỉ tóm tắt và không thay thế business case. Đường cơ sở phạm vi mô tả làm gì chứ không phải vì sao đầu tư. Kế hoạch mua sắm nói cách mua hàng hóa dịch vụ, không phải lý do đầu tư."
    },
    {
      id: "R151", domain: "process", area: "integration", topic: "Rà soát cuối giai đoạn",
      q: {
        en: "The design phase of a predictive project is ending and the team wants to start building, but two design deliverables are still incomplete. What should the project manager do?",
        vi: "Giai đoạn thiết kế của dự án theo hướng dự đoán sắp kết thúc và nhóm muốn bắt đầu xây dựng, nhưng hai sản phẩm thiết kế vẫn chưa xong. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Start the build in parallel and finish the design in the background, reviewing the phase only when the build ends.", vi: "Bắt đầu xây dựng song song và hoàn thiện thiết kế ở nền, chỉ rà soát giai đoạn khi việc xây dựng kết thúc." },
        { en: "Run a phase-end review against the exit criteria, record the decision, and approve, correct or stop before moving on.", vi: "Thực hiện rà soát cuối giai đoạn theo tiêu chí thoát, ghi nhận quyết định và duyệt, sửa hoặc dừng trước khi chuyển tiếp." },
        { en: "Skip the review because integrated change control already covers every decision about moving to the next phase.", vi: "Bỏ qua rà soát vì kiểm soát thay đổi tích hợp đã bao quát mọi quyết định chuyển sang giai đoạn kế tiếp." },
        { en: "Let the team agree informally that the missing deliverables are minor and move to the build phase straight away.", vi: "Để nhóm đồng thuận không chính thức rằng các sản phẩm còn thiếu là nhỏ và chuyển ngay sang giai đoạn xây dựng." }
      ],
      a: 1,
      exp: "Đáp án đúng: rà soát cuối giai đoạn (phase gate) so với tiêu chí thoát cho phép quyết định có kiểm soát: tiếp tục, sửa hay dừng, và lưu lại quyết định. Chạy song song và chỉ rà soát sau cùng làm tăng rủi ro làm lại. Kiểm soát thay đổi không thay thế rà soát giai đoạn. Đồng thuận không chính thức bỏ qua việc đánh giá khách quan và không có hồ sơ."
    },
    {
      id: "R152", domain: "process", area: "integration", topic: "Điều chỉnh quy trình (tailoring)",
      q: {
        en: "The company methodology requires twelve templates and weekly steering meetings for every project. You are assigned an eight-week internal tool with four team members and low risk. What is the BEST approach?",
        vi: "Phương pháp của công ty yêu cầu mười hai biểu mẫu và họp ban chỉ đạo hằng tuần cho mọi dự án. Anh/chị được giao một công cụ nội bộ kéo dài tám tuần, bốn thành viên và rủi ro thấp. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Tailor the methodology, keeping required governance while scaling documents and meetings to the project's size and risk.", vi: "Điều chỉnh phương pháp, giữ phần quản trị bắt buộc đồng thời giảm quy mô tài liệu và họp theo quy mô và rủi ro dự án." },
        { en: "Apply all twelve templates and weekly meetings in full, because the standard exists for every project in the company.", vi: "Áp dụng đầy đủ cả mười hai biểu mẫu và họp hằng tuần, vì chuẩn này tồn tại cho mọi dự án trong công ty." },
        { en: "Ignore the methodology and work informally, since a small low-risk project does not need any management process.", vi: "Bỏ qua phương pháp và làm việc không chính thức, vì dự án nhỏ rủi ro thấp không cần quy trình quản lý nào." },
        { en: "Ask the PMO for an exemption from all governance requirements, including reporting, approvals and change control.", vi: "Xin PMO miễn toàn bộ yêu cầu quản trị, bao gồm báo cáo, phê duyệt và kiểm soát thay đổi." }
      ],
      a: 0,
      exp: "Đáp án đúng: điều chỉnh (tailoring) phương pháp theo quy mô, độ phức tạp và rủi ro, giữ lại phần quản trị bắt buộc, là cách tiếp cận cân bằng. Áp dụng toàn bộ máy móc gây lãng phí và quan liêu. Làm việc không chính thức bỏ qua các kiểm soát tối thiểu. Xin miễn toàn bộ quản trị là cực đoan và có thể bị từ chối vì vi phạm chính sách."
    },
    {
      id: "B23", domain: "business", area: "integration", topic: "Thay đổi môi trường kinh tế",
      q: {
        en: "During execution, inflation raises the price of imported equipment by 15 percent, threatening the project's expected return. What should the project manager do?",
        vi: "Trong giai đoạn thực hiện, lạm phát làm giá thiết bị nhập khẩu tăng 15%, đe dọa lợi nhuận kỳ vọng của dự án. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Continue as planned, because the approved baseline stays valid and external prices are outside the team's control.", vi: "Tiếp tục như kế hoạch, vì đường cơ sở đã duyệt vẫn còn hiệu lực và giá bên ngoài nằm ngoài tầm kiểm soát của nhóm." },
        { en: "Assess the impact on cost and benefits, then submit options through change control to governance for a decision.", vi: "Đánh giá tác động lên chi phí và lợi ích, rồi trình các phương án qua kiểm soát thay đổi lên cơ quan quản trị để ra quyết định." },
        { en: "Cut the scope of the quality activities by the same amount so that the original budget does not have to change.", vi: "Cắt giảm phạm vi các hoạt động chất lượng một lượng tương đương để ngân sách ban đầu không phải thay đổi." },
        { en: "Wait until the project closes to measure the effect on benefits and record what was learned for future projects.", vi: "Chờ đến khi đóng dự án mới đo tác động lên lợi ích và ghi lại bài học cho các dự án sau." }
      ],
      a: 1,
      exp: "Đáp án đúng: thay đổi môi trường bên ngoài cần được phân tích tác động lên chi phí và lợi ích rồi đưa các phương án qua quy trình kiểm soát thay đổi để cơ quan quản trị quyết định. Cứ tiếp tục như kế hoạch là thụ động, bỏ qua rủi ro đã xảy ra. Cắt giảm chất lượng để giữ ngân sách làm hại sản phẩm. Chờ đến khi đóng dự án thì quá muộn để can thiệp."
    },
    {
      id: "B24", domain: "business", area: "integration", topic: "Quản lý thay đổi tổ chức",
      q: {
        en: "A project is delivering a new CRM. Staff understand why the change is needed and say they are willing to use it, but they report that they do not know how the new process works. What should the project manager focus on?",
        vi: "Một dự án đang triển khai hệ thống CRM mới. Nhân viên hiểu vì sao cần thay đổi và nói sẵn lòng dùng, nhưng họ báo không biết quy trình mới vận hành thế nào. Quản lý dự án nên tập trung vào điều gì?"
      },
      opts: [
        { en: "Repeat the communication about the reasons for the change, to raise awareness among all of the affected staff.", vi: "Lặp lại truyền thông về lý do thay đổi để nâng cao nhận thức của toàn bộ nhân viên bị ảnh hưởng." },
        { en: "Run incentive campaigns that increase staff desire to use the system, since motivation is the main gap here.", vi: "Chạy các chiến dịch khuyến khích để tăng mong muốn dùng hệ thống, vì động lực là khoảng trống chính ở đây." },
        { en: "Provide hands-on training, job aids and floor support before go-live so that staff gain the knowledge to use it.", vi: "Cung cấp đào tạo thực hành, tài liệu hướng dẫn công việc và hỗ trợ tại chỗ trước go-live để nhân viên có kiến thức sử dụng." },
        { en: "Set up audits and performance reviews to reinforce use of the new process after go-live and prevent old habits.", vi: "Thiết lập kiểm toán và đánh giá hiệu suất để củng cố việc dùng quy trình mới sau go-live và tránh thói quen cũ." }
      ],
      a: 2,
      exp: "Đáp án đúng: nhân viên đã hiểu lý do và có mong muốn, khoảng trống còn lại là kiến thức về cách làm, nên cần đào tạo thực hành và công cụ hỗ trợ (tương ứng bước Knowledge của mô hình ADKAR). Lặp lại truyền thông chỉ giải quyết nhận thức (awareness) vốn đã có. Khuyến khích tăng động lực (desire) cũng đã đủ. Củng cố sau go-live (reinforcement) là bước sau khi đã có kiến thức."
    },
    {
      id: "B25", domain: "business", area: "integration", topic: "Bảo vệ dữ liệu cá nhân",
      q: {
        en: "In an analytics project, the sprint team wants to copy production customer data into the test environment to make tests realistic. The data contains personal information. What should the project manager do?",
        vi: "Trong một dự án phân tích dữ liệu, nhóm sprint muốn sao chép dữ liệu khách hàng thật vào môi trường kiểm thử để test sát thực tế. Dữ liệu có thông tin cá nhân. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Allow the copy but restrict access to team members and promise to delete the data when the project ends.", vi: "Cho phép sao chép nhưng hạn chế quyền truy cập cho thành viên nhóm và hứa xóa dữ liệu khi dự án kết thúc." },
        { en: "Allow the copy, because customers accepted general terms of service that probably cover use for testing.", vi: "Cho phép sao chép, vì khách hàng đã chấp nhận điều khoản dịch vụ chung mà có lẽ bao gồm việc dùng để kiểm thử." },
        { en: "Postpone all testing until the product owner can find a way to obtain written consent from every customer.", vi: "Hoãn toàn bộ kiểm thử cho đến khi product owner tìm cách lấy được văn bản đồng ý từ từng khách hàng." },
        { en: "Consult the data protection officer and use masked or anonymised data for testing, as the regulations require.", vi: "Tham vấn cán bộ bảo vệ dữ liệu và dùng dữ liệu đã che hoặc ẩn danh để kiểm thử, theo yêu cầu quy định." }
      ],
      a: 3,
      exp: "Đáp án đúng: PM phải bảo đảm tuân thủ quy định bảo vệ dữ liệu cá nhân, tham vấn chuyên gia và dùng dữ liệu đã che hoặc ẩn danh nên vẫn kiểm thử được. Hạn chế truy cập và hứa xóa sau không làm việc dùng dữ liệu thật hợp pháp. Dựa vào điều khoản chung là suy đoán, không phải căn cứ pháp lý. Hoãn toàn bộ kiểm thử là phản ứng quá mức, làm chậm dự án khi có giải pháp khả thi."
    },
    {
      id: "B26", domain: "process", area: "integration", topic: "Mô hình chấm điểm chọn dự án",
      q: {
        en: "A portfolio committee has ten competing project proposals and funds for only four. Strategic fit, risk, benefit and cost all matter. You are asked how to rank them. What is the MOST appropriate method?",
        vi: "Hội đồng danh mục có mười đề xuất dự án cạnh tranh nhưng chỉ đủ vốn cho bốn dự án. Mức phù hợp chiến lược, rủi ro, lợi ích và chi phí đều quan trọng. Anh/chị được hỏi cách xếp hạng. Phương pháp phù hợp nhất là gì?"
      },
      opts: [
        { en: "Rank the proposals purely by lowest total cost, so that the largest possible number of projects can be funded.", vi: "Xếp hạng đề xuất thuần theo tổng chi phí thấp nhất để có thể tài trợ được nhiều dự án nhất." },
        { en: "Fund the proposals in the order they were submitted, as that is the simplest and least disputed approach.", vi: "Tài trợ các đề xuất theo thứ tự nộp, vì đó là cách đơn giản nhất và ít gây tranh cãi nhất." },
        { en: "Use a weighted scoring model with criteria and weights agreed in advance, and rank by the total weighted score.", vi: "Dùng mô hình chấm điểm có trọng số với tiêu chí và trọng số thống nhất trước, rồi xếp hạng theo tổng điểm có trọng số." },
        { en: "Let the most senior sponsor on the committee select the four proposals based on his or her own judgement.", vi: "Để nhà tài trợ cấp cao nhất trong hội đồng chọn bốn đề xuất theo đánh giá cá nhân của họ." }
      ],
      a: 2,
      exp: "Đáp án đúng: mô hình chấm điểm có trọng số (weighted scoring) cho phép cân nhắc nhiều tiêu chí như phù hợp chiến lược, rủi ro, lợi ích và chi phí một cách minh bạch và nhất quán. Chỉ xét chi phí thấp bỏ qua giá trị chiến lược. Tài trợ theo thứ tự nộp không liên quan đến giá trị. Để một người chọn theo cảm tính thiếu minh bạch và dễ thiên vị."
    },
    {
      id: "P90", domain: "people", area: "stakeholder", topic: "Người phê duyệt chặn cửa",
      q: {
        en: "A security compliance reviewer must approve every release, but his approvals regularly take three weeks and the team keeps missing milestones. He has never been invited to planning sessions. What should you do FIRST?",
        vi: "Một người rà soát tuân thủ bảo mật phải duyệt mọi bản phát hành, nhưng việc duyệt của ông thường mất ba tuần và nhóm liên tục trễ cột mốc. Ông chưa bao giờ được mời vào các buổi lập kế hoạch. Anh/chị nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Ask the sponsor to order the reviewer to approve future releases within one week, whatever his findings are.", vi: "Đề nghị nhà tài trợ ra lệnh cho người rà soát duyệt các bản phát hành sau trong một tuần, bất kể phát hiện của ông." },
        { en: "Add three weeks of buffer before every release and tell the team that security approvals will always be slow.", vi: "Thêm ba tuần đệm trước mỗi bản phát hành và nói với nhóm rằng việc duyệt bảo mật luôn chậm." },
        { en: "Meet the reviewer to learn his criteria and constraints, then agree on early involvement and a review timeline.", vi: "Gặp người rà soát để hiểu tiêu chí và hạn chế của ông, rồi thống nhất việc tham gia sớm và thời hạn rà soát." },
        { en: "Send the reviewer each release package earlier than before and wait for his reply before planning anything else.", vi: "Gửi gói phát hành cho người rà soát sớm hơn trước và chờ phản hồi của ông rồi mới lập kế hoạch việc khác." }
      ],
      a: 2,
      exp: "Đáp án đúng: người rà soát là bên liên quan có quyền chặn cửa nhưng chưa được gắn kết. Gặp để hiểu tiêu chí và ràng buộc của ông, rồi thống nhất tham gia sớm và thời hạn là cách xử lý nguyên nhân gốc. Nhờ nhà tài trợ ra lệnh là leo thang quá sớm và làm tổn hại quan hệ, lại có nguy cơ bỏ qua rủi ro bảo mật. Thêm ba tuần đệm chỉ chấp nhận vấn đề thay vì giải quyết. Chỉ gửi gói sớm hơn mà không trao đổi thì không giúp hiểu tiêu chí và vẫn để ông ngoài kế hoạch."
    },
    {
      id: "P91", domain: "people", area: "stakeholder", topic: "Sprint Review: người nói lấn át",
      q: {
        en: "In sprint reviews, one department head dominates the discussion and pushes his own feature requests, while the other stakeholders stay silent. As Scrum Master, what is the BEST approach?",
        vi: "Trong các buổi sprint review, một trưởng phòng chi phối thảo luận và đẩy yêu cầu tính năng riêng của mình, trong khi các bên liên quan khác im lặng. Là Scrum Master, cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Stop inviting the department head and send him a short written summary after each review instead.", vi: "Ngừng mời trưởng phòng đó và thay bằng việc gửi cho ông bản tóm tắt ngắn sau mỗi buổi review." },
        { en: "Let the discussion run as it is, because the loudest stakeholder usually represents the most important needs.", vi: "Để thảo luận diễn ra như hiện tại vì bên liên quan nói to nhất thường đại diện cho nhu cầu quan trọng nhất." },
        { en: "Ask the Product Owner to accept his requests so that he stops raising them during the reviews.", vi: "Đề nghị Product Owner chấp nhận các yêu cầu của ông để ông không nêu chúng nữa trong buổi review." },
        { en: "Facilitate with timeboxed turns so all stakeholders contribute, and route new requests through the Product Owner.", vi: "Điều phối bằng lượt phát biểu có giới hạn thời gian để mọi bên cùng đóng góp, và đưa yêu cầu mới qua Product Owner." }
      ],
      a: 3,
      exp: "Đáp án đúng: Scrum Master điều phối để mọi bên liên quan được lên tiếng, còn yêu cầu mới được Product Owner xếp thứ tự trong backlog. Loại người đó ra khỏi buổi review làm mất phản hồi giá trị và gây căng thẳng. Để mặc cho người nói to nhất chi phối là thiên lệch, bỏ lỡ nhu cầu của người im lặng. Ép Product Owner chấp nhận yêu cầu phá vỡ việc ưu tiên backlog dựa trên giá trị."
    },
    {
      id: "P92", domain: "business", area: "stakeholder", topic: "Bảo mật sổ đăng ký bên liên quan",
      q: {
        en: "While preparing for an audit, you find that the stakeholder register on the shared drive contains blunt personal remarks about several executives, and the file is open to the whole team. What should you do?",
        vi: "Khi chuẩn bị kiểm toán, anh/chị phát hiện sổ đăng ký bên liên quan trên ổ chung chứa nhận xét cá nhân thẳng thừng về một số lãnh đạo, và tệp mở cho cả nhóm. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Restrict access, rewrite remarks in factual professional terms, and share sensitive parts only on a need-to-know basis.", vi: "Hạn chế quyền truy cập, viết lại nhận xét theo cách khách quan chuyên nghiệp, và chỉ chia sẻ phần nhạy cảm theo nguyên tắc cần biết." },
        { en: "Delete the register completely and rebuild it from memory after the audit is over, so that no remarks remain on record.", vi: "Xóa hoàn toàn sổ đăng ký và dựng lại từ trí nhớ sau khi kiểm toán kết thúc, để không còn nhận xét nào trên hồ sơ." },
        { en: "Leave the file as it is, because the team needs complete candour to manage every stakeholder properly and quickly.", vi: "Giữ nguyên tệp vì nhóm cần sự thẳng thắn đầy đủ để quản lý từng bên liên quan một cách đúng đắn và nhanh chóng." },
        { en: "Ask team members to sign a statement that they will not discuss the remarks, and keep the file open to all.", vi: "Yêu cầu thành viên ký cam kết không bàn về các nhận xét đó và vẫn để tệp mở cho tất cả." }
      ],
      a: 0,
      exp: "Đáp án đúng: sổ đăng ký bên liên quan chứa thông tin nhạy cảm nên phải kiểm soát truy cập và ghi nhận xét theo hướng khách quan, chuyên nghiệp, chỉ chia sẻ cho người cần biết. Xóa sổ và dựng lại là mất tài liệu cần cho kiểm toán và không giải quyết gốc rễ. Giữ nguyên tệp mở là bỏ qua rủi ro rò rỉ và làm hỏng niềm tin. Cam kết bằng văn bản mà vẫn để mở tệp thì rủi ro vẫn còn."
    },
    {
      id: "P93", domain: "people", area: "stakeholder", topic: "Mệt mỏi vì họp (stakeholder fatigue)",
      q: {
        en: "On a long agile program, attendance of business representatives at fortnightly demos has dropped sharply and their feedback has become brief. What should you do FIRST?",
        vi: "Trong một chương trình agile dài hạn, số đại diện nghiệp vụ dự demo hai tuần một lần giảm mạnh và phản hồi của họ ngày càng ngắn. Anh/chị nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Make demo attendance mandatory and report absent representatives to their line managers at the end of every sprint.", vi: "Bắt buộc tham dự demo và báo cáo các đại diện vắng mặt cho quản lý trực tiếp của họ vào cuối mỗi sprint." },
        { en: "Ask the representatives why they disengaged, then adjust the demo format and frequency to what is useful.", vi: "Hỏi các đại diện vì sao họ giảm gắn kết, rồi điều chỉnh hình thức và tần suất demo theo điều họ thấy hữu ích." },
        { en: "Reduce the demos to once a quarter so that business representatives are not interrupted by them as often.", vi: "Giảm demo còn một lần mỗi quý để các đại diện nghiệp vụ không bị các buổi demo làm phiền thường xuyên." },
        { en: "Replace the demos with a detailed written release note and treat any silence as approval of the work.", vi: "Thay demo bằng ghi chú phát hành chi tiết bằng văn bản và coi mọi sự im lặng là chấp thuận công việc." }
      ],
      a: 1,
      exp: "Đáp án đúng: cần tìm hiểu nguyên nhân giảm gắn kết (mệt mỏi, nội dung không còn giá trị...) rồi điều chỉnh cách thức tương tác cho phù hợp. Bắt buộc tham dự và báo cáo cho quản lý là ép buộc, làm tăng sự phản kháng mà không cải thiện chất lượng phản hồi. Giảm demo xuống một lần mỗi quý làm vòng phản hồi quá dài, trái nguyên tắc agile. Thay bằng văn bản và coi im lặng là đồng ý là mất kênh phản hồi trực tiếp."
    },
    {
      id: "P94", domain: "people", area: "stakeholder", topic: "Bên liên quan đi vòng qua PM",
      q: {
        en: "A senior marketing director regularly gives tasks directly to your team members, bypassing you, and the planned work is slipping. What is the BEST response?",
        vi: "Một giám đốc marketing cấp cao thường xuyên giao việc trực tiếp cho thành viên nhóm, bỏ qua anh/chị, và công việc theo kế hoạch bị trễ. Cách ứng xử tốt nhất là gì?"
      },
      opts: [
        { en: "Meet the director, explain the impact, agree that requests flow through you and change control, and brief the team.", vi: "Gặp giám đốc, giải thích tác động, thống nhất yêu cầu đi qua anh/chị và kiểm soát thay đổi, rồi thông báo cho nhóm." },
        { en: "Instruct team members to refuse every request from the director until he formally apologises to you in writing.", vi: "Chỉ đạo thành viên từ chối mọi yêu cầu của giám đốc cho đến khi ông xin lỗi anh/chị bằng văn bản." },
        { en: "Accept the situation and add his tasks to the schedule without evaluating their effect on the project baseline.", vi: "Chấp nhận tình huống và đưa các việc của ông vào lịch mà không đánh giá tác động lên đường cơ sở của dự án." },
        { en: "Report the director to the sponsor immediately and ask for a written reprimand to stop this behaviour.", vi: "Báo ngay giám đốc lên nhà tài trợ và đề nghị khiển trách bằng văn bản để chấm dứt hành vi này." }
      ],
      a: 0,
      exp: "Đáp án đúng: trao đổi trực tiếp, nêu rõ tác động và thống nhất kênh yêu cầu (qua PM và kiểm soát thay đổi) giải quyết nguyên nhân và giữ quan hệ. Bảo nhóm từ chối và đòi xin lỗi là đối đầu, gây hại cho quan hệ với bên liên quan có ảnh hưởng. Nhận việc mà không đánh giá tác động là bỏ qua kiểm soát thay đổi. Báo lên nhà tài trợ và đòi khiển trách là leo thang quá sớm khi chưa thử trao đổi."
    },
    {
      id: "P95", domain: "people", area: "stakeholder", topic: "Người đại diện khách hàng thay đổi",
      q: {
        en: "The customer representative on an agile project has changed three times in two months, and each newcomer questions priorities that were agreed earlier. What should you do?",
        vi: "Người đại diện khách hàng trong dự án agile đã đổi ba lần trong hai tháng, và mỗi người mới đều nghi ngờ các ưu tiên đã thống nhất trước đó. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Treat every earlier decision as void and rerun backlog prioritisation workshops with each new representative.", vi: "Coi mọi quyết định trước đó là vô hiệu và tổ chức lại workshop ưu tiên backlog với mỗi đại diện mới." },
        { en: "Brief each newcomer on the vision, backlog rationale and past decisions, and ask for one stable decision-maker.", vi: "Giới thiệu cho mỗi người mới về tầm nhìn, lý do sắp xếp backlog, quyết định trước đó, và đề nghị có một người quyết định ổn định." },
        { en: "Continue sprint work without involving the new representatives, since the original agreement still stands.", vi: "Tiếp tục công việc sprint mà không làm việc với các đại diện mới vì thỏa thuận ban đầu vẫn còn hiệu lực." },
        { en: "Escalate to the customer's chief executive and demand that the contract be renegotiated because of the instability.", vi: "Báo lên tổng giám đốc của khách hàng và đòi đàm phán lại hợp đồng vì sự bất ổn này." }
      ],
      a: 1,
      exp: "Đáp án đúng: bàn giao ngữ cảnh cho từng người mới (tầm nhìn, lý do ưu tiên, quyết định cũ) và đề nghị khách hàng có một người ra quyết định ổn định giúp giữ nhịp mà vẫn tôn trọng khách hàng. Coi mọi quyết định cũ là vô hiệu làm lãng phí công sức và gây mất ổn định. Bỏ qua đại diện mới khiến họ không đồng thuận và rủi ro bị phản đối về sau. Leo thang và đòi đàm phán lại hợp đồng là phản ứng quá mức khi chưa thử các biện pháp hợp tác."
    },
    {
      id: "P96", domain: "people", area: "stakeholder", topic: "Báo tin xấu cho nhà tài trợ",
      q: {
        en: "Your analysis shows the project will finish six weeks late because a key supplier failed to deliver. The sponsor expects a positive update tomorrow. What is the BEST approach?",
        vi: "Phân tích cho thấy dự án sẽ trễ sáu tuần vì một nhà cung cấp chính không giao hàng. Nhà tài trợ mong chờ một cập nhật tích cực vào ngày mai. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Present only the positive results tomorrow and raise the delay once you have recovered at least half of it.", vi: "Chỉ trình bày kết quả tích cực ngày mai và nêu việc trễ khi đã bù lại ít nhất một nửa." },
        { en: "Send a short email mentioning some schedule risks while avoiding any detailed explanation of the supplier problem.", vi: "Gửi email ngắn nêu vài rủi ro tiến độ nhưng tránh giải thích chi tiết về vấn đề nhà cung cấp." },
        { en: "Tell the sponsor early, with the cause, impact and recovery options, and ask which direction to take.", vi: "Báo sớm cho nhà tài trợ, kèm nguyên nhân, tác động và các phương án phục hồi, và hỏi hướng đi nên chọn." },
        { en: "Ask the team to compress the schedule quietly and inform the sponsor only if the compression fails.", vi: "Yêu cầu nhóm âm thầm nén tiến độ và chỉ báo nhà tài trợ nếu việc nén thất bại." }
      ],
      a: 2,
      exp: "Đáp án đúng: tin xấu cần được báo sớm, trung thực, kèm nguyên nhân, tác động và các phương án để nhà tài trợ ra quyết định. Giấu việc trễ cho đến khi bù được một nửa là thiếu minh bạch và vi phạm đạo đức nghề nghiệp. Email mơ hồ về rủi ro không cho nhà tài trợ đủ thông tin để hành động. Nén tiến độ lặng lẽ mà không báo cáo có thể làm tăng chi phí và rủi ro mà nhà tài trợ không biết."
    },
    {
      id: "P97", domain: "people", area: "stakeholder", topic: "Bên liên quan can thiệp chi tiết",
      q: {
        en: "A stakeholder insists on reviewing every user story in detail and demands daily written progress reports from developers, which keeps interrupting the agile team. How should you respond?",
        vi: "Một bên liên quan đòi xem xét chi tiết từng user story và yêu cầu lập trình viên gửi báo cáo tiến độ bằng văn bản hằng ngày, làm nhóm agile liên tục bị gián đoạn. Anh/chị nên ứng xử thế nào?"
      },
      opts: [
        { en: "Allow the daily reports, since the stakeholder funds part of the project and has a right to any information.", vi: "Chấp nhận báo cáo hằng ngày vì bên liên quan này tài trợ một phần dự án và có quyền nhận mọi thông tin." },
        { en: "Tell the stakeholder that agile teams are self-organising and that he may only attend the sprint review.", vi: "Nói với bên liên quan rằng nhóm agile tự tổ chức và ông chỉ được tham dự buổi sprint review." },
        { en: "Ask the developers to write the daily reports after working hours so that sprint work is not disrupted.", vi: "Yêu cầu lập trình viên viết báo cáo hằng ngày ngoài giờ làm để công việc sprint không bị gián đoạn." },
        { en: "Find out what he worries about, then offer an information radiator and a regular touchpoint through you instead.", vi: "Tìm hiểu điều ông lo ngại, rồi thay vào đó đề xuất bảng thông tin trực quan và một buổi trao đổi định kỳ qua anh/chị." }
      ],
      a: 3,
      exp: "Đáp án đúng: hiểu mối lo thật sự rồi đáp ứng bằng bảng thông tin trực quan (information radiator) và đầu mối trao đổi định kỳ vừa tăng minh bạch vừa bảo vệ nhóm khỏi gián đoạn. Chấp nhận báo cáo hằng ngày làm nhóm mất tập trung và chuyển gánh nặng sang lập trình viên. Chỉ cho dự review là hạn chế thông tin, khiến ông thêm lo lắng. Bắt làm ngoài giờ gây quá tải và không giải quyết nguyên nhân."
    },
    {
      id: "P98", domain: "people", area: "stakeholder", topic: "Cộng đồng địa phương phản đối",
      q: {
        en: "A construction project is facing protests from nearby residents about noise and traffic. They were never consulted during planning. What should the project manager do?",
        vi: "Một dự án xây dựng đang bị cư dân lân cận phản đối vì tiếng ồn và giao thông. Họ chưa từng được tham vấn khi lập kế hoạch. Giám đốc dự án nên làm gì?"
      },
      opts: [
        { en: "Continue as planned, because the permits are valid and all legal requirements have already been met.", vi: "Tiếp tục theo kế hoạch vì giấy phép còn hiệu lực và mọi yêu cầu pháp lý đã được đáp ứng." },
        { en: "Hire a public relations firm to publish positive messages about the project benefits across local media.", vi: "Thuê công ty quan hệ công chúng đăng thông điệp tích cực về lợi ích của dự án trên truyền thông địa phương." },
        { en: "Meet the residents, listen to their concerns, and look at adjustments such as work hours and truck routes.", vi: "Gặp cư dân, lắng nghe mối quan ngại và xem xét điều chỉnh như giờ làm việc và tuyến đường xe tải." },
        { en: "Ask the local authority to restrict protests near the site so that work can proceed on schedule.", vi: "Đề nghị chính quyền địa phương hạn chế biểu tình gần công trường để công việc tiến hành đúng tiến độ." }
      ],
      a: 2,
      exp: "Đáp án đúng: cư dân là bên liên quan bên ngoài bị ảnh hưởng; cần gắn kết, lắng nghe và điều chỉnh những gì có thể (giờ làm, tuyến xe) rồi cập nhật kế hoạch gắn kết. Chỉ dựa vào giấy phép hợp lệ là bỏ qua quan hệ và rủi ro danh tiếng, trễ tiến độ. Truyền thông một chiều không giải quyết mối lo của họ. Nhờ chính quyền hạn chế biểu tình là cách đối phó, làm xung đột leo thang."
    },
    {
      id: "P99", domain: "people", area: "stakeholder", topic: "Phản hồi thấp trong demo từ xa",
      q: {
        en: "In remote sprint reviews, stakeholders keep their cameras off and rarely comment, and the team receives almost no feedback on the increment. What should you do?",
        vi: "Trong các buổi sprint review từ xa, các bên liên quan tắt camera và hiếm khi góp ý, nhóm gần như không nhận được phản hồi về increment. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Use interactive techniques such as live walkthroughs, polls and direct questions, plus a short follow-up form.", vi: "Dùng kỹ thuật tương tác như trình diễn trực tiếp, bình chọn và câu hỏi gọi tên, cùng một biểu mẫu theo dõi ngắn." },
        { en: "Treat the silence as approval and move to the next sprint without changing the format of the review or asking anyone why.", vi: "Coi sự im lặng là chấp thuận và chuyển sang sprint tiếp theo mà không đổi hình thức buổi review hay hỏi ai về lý do." },
        { en: "Require stakeholders to turn their cameras on and send written feedback within one hour of the end of every review.", vi: "Yêu cầu các bên liên quan bật camera và gửi phản hồi bằng văn bản trong vòng một giờ sau khi kết thúc mỗi buổi review." },
        { en: "Cancel the live reviews and send recorded demos by email with a note that giving feedback is entirely optional.", vi: "Hủy buổi review trực tiếp và gửi video demo ghi sẵn qua email kèm ghi chú rằng góp ý hoàn toàn là tùy chọn." }
      ],
      a: 0,
      exp: "Đáp án đúng: tăng tương tác bằng trình diễn trực tiếp, bình chọn, câu hỏi cụ thể và biểu mẫu ngắn giúp thu được phản hồi mà vẫn giữ vòng lặp inspect-adapt. Coi im lặng là đồng ý là bỏ lỡ rủi ro sản phẩm sai nhu cầu. Ép bật camera và hạn chót một giờ là biện pháp cứng nhắc, không tạo động lực. Chuyển sang video ghi sẵn với góp ý tùy chọn làm giảm thêm phản hồi."
    },
    {
      id: "P100", domain: "people", area: "stakeholder", topic: "Phòng ban hỗ trợ không phối hợp",
      q: {
        en: "Testing needs three staff from the operations department, but their manager keeps postponing, saying the team is busy with daily work. What is the BEST action?",
        vi: "Việc kiểm thử cần ba nhân viên của phòng vận hành, nhưng quản lý phòng liên tục hoãn, nói nhóm đang bận việc hằng ngày. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Escalate to the sponsor right away and demand that the manager release all three staff without any discussion.", vi: "Leo thang ngay lên nhà tài trợ và yêu cầu quản lý phải giải phóng cả ba nhân viên mà không cần thảo luận gì." },
        { en: "Hire external testers at project expense and do not tell the operations manager about the decision taken.", vi: "Thuê tester bên ngoài bằng ngân sách dự án và không báo cho quản lý phòng vận hành biết quyết định đã đưa ra." },
        { en: "Cut the test scope down to what the available people can cover and update the baseline much later on.", vi: "Cắt giảm phạm vi kiểm thử xuống mức những người sẵn có đảm nhận được và cập nhật đường cơ sở muộn hơn nhiều." },
        { en: "Meet the manager, understand his workload, show the benefit to his team, and negotiate a workable schedule.", vi: "Gặp quản lý, hiểu khối lượng việc của ông, cho thấy lợi ích với nhóm của ông và thương lượng lịch phù hợp." }
      ],
      a: 3,
      exp: "Đáp án đúng: trước hết hiểu ràng buộc của quản lý, cho thấy lợi ích của dự án với phòng ông và đàm phán lịch khả thi là cách hợp tác, bền vững. Leo thang ngay lên nhà tài trợ khi chưa thử trao đổi là quá sớm. Thuê ngoài mà không báo gây mất niềm tin và phát sinh chi phí ngoài kế hoạch. Cắt phạm vi kiểm thử mà không qua kiểm soát thay đổi làm giảm chất lượng và vi phạm quy trình."
    },
    {
      id: "P101", domain: "people", area: "stakeholder", topic: "Quyền ra quyết định của Product Owner",
      q: {
        en: "Three executives each give the Product Owner conflicting priority instructions, and the backlog changes almost every day. The Product Owner is frustrated. What should you do?",
        vi: "Ba lãnh đạo mỗi người đưa cho Product Owner các chỉ đạo ưu tiên mâu thuẫn nhau, và backlog thay đổi gần như mỗi ngày. Product Owner rất bực bội. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Tell the Product Owner to follow the instruction of the most senior executive each time a conflict arises between them.", vi: "Bảo Product Owner làm theo chỉ đạo của lãnh đạo cấp cao nhất mỗi khi có mâu thuẫn giữa họ." },
        { en: "Facilitate a session with the executives and Product Owner to align vision, priorities and decision rights.", vi: "Điều phối buổi họp giữa các lãnh đạo và Product Owner để thống nhất tầm nhìn, ưu tiên và quyền quyết định." },
        { en: "Freeze the backlog for the next three sprints so that nobody is allowed to change any priorities during that time.", vi: "Đóng băng backlog trong ba sprint tới để không ai được thay đổi bất kỳ ưu tiên nào trong thời gian đó." },
        { en: "Let the team select backlog items by themselves, since the executives are unable to agree among themselves.", vi: "Để nhóm tự chọn các hạng mục backlog vì các lãnh đạo không thể thống nhất với nhau." }
      ],
      a: 1,
      exp: "Đáp án đúng: vấn đề gốc là thiếu thống nhất tầm nhìn và thẩm quyền ra quyết định; cần điều phối để các lãnh đạo và Product Owner cùng thỏa thuận. Làm theo người cấp cao nhất mỗi lần sẽ làm yếu vai trò Product Owner và bỏ qua nhu cầu của hai người còn lại. Đóng băng backlog ba sprint cứng nhắc, trái nguyên tắc thích ứng của agile. Để nhóm tự chọn bỏ qua định hướng giá trị kinh doanh mà bên liên quan phải cho."
    },
    {
      id: "P102", domain: "people", area: "stakeholder", topic: "Tin đồn về dự án",
      q: {
        en: "Rumours spread that the new system will lead to layoffs, and staff are withdrawing from requirements workshops. The project has no such plan. What should you do?",
        vi: "Tin đồn lan truyền rằng hệ thống mới sẽ dẫn đến cắt giảm nhân sự, và nhân viên rút khỏi các workshop yêu cầu. Dự án không có kế hoạch như vậy. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Ignore the rumours, because commenting on them would only give them more credibility among staff.", vi: "Phớt lờ tin đồn vì bình luận về chúng chỉ làm tin đồn thêm đáng tin trong nhân viên." },
        { en: "Communicate the facts openly with sponsor support, hold Q and A sessions, and keep updates regular.", vi: "Truyền thông sự thật cởi mở với sự hỗ trợ của nhà tài trợ, tổ chức hỏi đáp và cập nhật thường xuyên." },
        { en: "Ask the human resources department to issue warnings to employees who are spreading the rumours.", vi: "Đề nghị phòng nhân sự cảnh cáo những nhân viên đang lan truyền tin đồn." },
        { en: "Cancel the workshops until the rumours disappear and restart them when staff feel calmer again.", vi: "Hủy các workshop cho đến khi tin đồn biến mất và bắt đầu lại khi nhân viên đã bình tĩnh hơn." }
      ],
      a: 1,
      exp: "Đáp án đúng: tin đồn được dập bằng thông tin chính xác, nhất quán và đối thoại hai chiều, có sự ủng hộ của nhà tài trợ. Phớt lờ để mặc tin đồn lan rộng và nỗi lo tăng. Cảnh cáo nhân viên là trừng phạt, làm họ thêm sợ và không nói thật. Hủy workshop làm trễ yêu cầu và để lỗ hổng thông tin tiếp tục tồn tại."
    },
    {
      id: "P103", domain: "people", area: "stakeholder", topic: "Giải thích agile cho bên liên quan",
      q: {
        en: "Executives at a company adopting agile ask for a fixed delivery date and full scope for a product that is still being discovered. What is the BEST response?",
        vi: "Lãnh đạo của một công ty đang chuyển sang agile đòi ngày giao hàng cố định và đầy đủ phạm vi cho một sản phẩm vẫn đang được khám phá. Cách phản hồi tốt nhất là gì?"
      },
      opts: [
        { en: "Provide a detailed fixed-scope plan with exact dates and handle any variation later through change requests.", vi: "Đưa kế hoạch phạm vi cố định chi tiết với ngày chính xác và xử lý mọi biến động sau bằng yêu cầu thay đổi." },
        { en: "Refuse to give any date at all, because agile teams do not forecast or commit to delivery.", vi: "Từ chối đưa bất kỳ ngày nào vì nhóm agile không dự báo hay cam kết việc giao hàng." },
        { en: "Ask the team to estimate every backlog item in hours now and commit the whole scope to the executives.", vi: "Yêu cầu nhóm ước tính mọi hạng mục backlog theo giờ ngay bây giờ và cam kết toàn bộ phạm vi với lãnh đạo." },
        { en: "Coach them on agile and share a roadmap with release forecasts and ranges, updated as learning emerges.", vi: "Huấn luyện họ về agile và chia sẻ lộ trình với dự báo phát hành theo khoảng, cập nhật khi có thêm hiểu biết." }
      ],
      a: 3,
      exp: "Đáp án đúng: huấn luyện bên liên quan và cung cấp lộ trình với dự báo theo khoảng, cập nhật theo học hỏi, vừa minh bạch vừa phù hợp bản chất agile. Kế hoạch cố định chi tiết cho sản phẩm còn đang khám phá tạo cam kết giả. Từ chối đưa mọi dự báo là thiếu hợp tác, agile vẫn dự báo bằng velocity và roadmap. Ước tính mọi hạng mục theo giờ và cam kết toàn bộ phạm vi bỏ qua sự bất định ở giai đoạn này."
    },
    {
      id: "P104", domain: "people", area: "stakeholder", topic: "Nhà tài trợ mới thay thế",
      q: {
        en: "Your sponsor was reassigned, and a new executive with a different strategic focus has taken over sponsorship mid-project. What should you do FIRST?",
        vi: "Nhà tài trợ của anh/chị được điều chuyển, và một lãnh đạo mới có trọng tâm chiến lược khác tiếp quản vai trò giữa dự án. Anh/chị nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Meet the new sponsor, brief the project, learn expectations, and re-check objectives and the stakeholder register.", vi: "Gặp nhà tài trợ mới, giới thiệu dự án, tìm hiểu kỳ vọng và rà soát lại mục tiêu cùng sổ đăng ký bên liên quan." },
        { en: "Continue with the existing plan and report to the new sponsor only at the next scheduled milestone review meeting.", vi: "Tiếp tục kế hoạch hiện tại và chỉ báo cáo cho nhà tài trợ mới ở cuộc họp rà soát cột mốc theo lịch tiếp theo." },
        { en: "Ask the new sponsor to sign off the original charter without any discussion in order to save time on approval.", vi: "Đề nghị nhà tài trợ mới ký duyệt điều lệ ban đầu mà không thảo luận gì để tiết kiệm thời gian phê duyệt." },
        { en: "Rewrite the project scope immediately so that it matches the strategic focus of the new sponsor and notify the team.", vi: "Viết lại phạm vi dự án ngay lập tức để khớp với trọng tâm chiến lược của nhà tài trợ mới rồi thông báo cho nhóm." }
      ],
      a: 0,
      exp: "Đáp án đúng: nhà tài trợ mới là bên liên quan then chốt cần được gặp sớm để nắm kỳ vọng, đồng thuận mục tiêu và cập nhật sổ đăng ký. Chỉ báo cáo ở cột mốc sau làm chậm sự đồng thuận và có thể dẫn đến bất ngờ. Ép ký điều lệ mà không thảo luận bỏ qua khác biệt chiến lược. Viết lại phạm vi ngay mà không phân tích và không qua kiểm soát thay đổi là hành động vội vàng."
    },
    {
      id: "P105", domain: "people", area: "stakeholder", topic: "Mức hài lòng của bên liên quan thấp",
      q: {
        en: "After the third release, the stakeholder satisfaction survey scores 5 out of 10, with comments about poor visibility of upcoming work. The team's velocity is stable. What should you do?",
        vi: "Sau lần phát hành thứ ba, khảo sát mức hài lòng của bên liên quan chỉ đạt 5 trên 10, với góp ý về việc thiếu tầm nhìn vào công việc sắp tới. Velocity của nhóm ổn định. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Do nothing for now, since velocity is stable and the team is delivering at the planned rate every sprint.", vi: "Chưa làm gì vì velocity ổn định và nhóm đang giao hàng đúng tốc độ dự kiến ở mỗi sprint." },
        { en: "Lower expectations by telling stakeholders that agile teams are unable to offer more visibility into upcoming work.", vi: "Hạ kỳ vọng bằng cách nói với các bên liên quan rằng nhóm agile không thể cung cấp thêm tầm nhìn vào công việc sắp tới." },
        { en: "Review the feedback with stakeholders, add roadmap and backlog views, and inspect results in the retrospective.", vi: "Xem lại phản hồi cùng các bên liên quan, bổ sung roadmap và backlog, rồi kiểm tra kết quả ở retrospective." },
        { en: "Hold the next release until the survey score reaches at least 8 out of 10 from all stakeholders in a new survey.", vi: "Giữ lại bản phát hành tiếp theo cho đến khi điểm khảo sát đạt ít nhất 8 trên 10 từ mọi bên liên quan trong một khảo sát mới." }
      ],
      a: 2,
      exp: "Đáp án đúng: dùng phản hồi để cải tiến: xem cùng các bên liên quan, tăng minh bạch bằng roadmap và backlog trực quan, rồi kiểm tra kết quả ở retrospective theo vòng inspect-adapt. Velocity ổn định không có nghĩa bên liên quan hài lòng, nên không làm gì là sai. Nói agile không thể minh bạch hơn là sai về bản chất agile. Giữ lại bản phát hành đến khi điểm đạt 8 làm mất giá trị giao hàng và không giải quyết nguyên nhân."
    },
    {
      id: "P106", domain: "people", area: "stakeholder", topic: "Bên liên quan đổi ý liên tục",
      q: {
        en: "A key business stakeholder repeatedly changes her mind about approved requirements, then claims the team misunderstood her. What is the BEST action?",
        vi: "Một bên liên quan nghiệp vụ chủ chốt liên tục đổi ý về các yêu cầu đã duyệt, rồi cho rằng nhóm hiểu sai ý bà. Hành động tốt nhất là gì?"
      },
      opts: [
        { en: "Stop accepting her input from now on and use only the written requirements from the original kickoff meeting.", vi: "Ngừng nhận ý kiến của bà từ nay và chỉ dùng các yêu cầu bằng văn bản từ buổi họp khởi động ban đầu." },
        { en: "Implement every new instruction at once to keep her satisfied and avoid any open conflict with her or her team.", vi: "Thực hiện mọi chỉ dẫn mới ngay lập tức để bà hài lòng và tránh mọi xung đột công khai với bà hoặc nhóm của bà." },
        { en: "Ask her manager to replace her as the business contact for the project without any prior discussion with her.", vi: "Đề nghị quản lý của bà thay bà làm đầu mối nghiệp vụ của dự án mà không trao đổi gì trước với bà." },
        { en: "Document decisions with her sign-off, review in short cycles, and route later changes through change control.", vi: "Ghi lại quyết định có chữ ký xác nhận của bà, rà soát theo chu kỳ ngắn và đưa các thay đổi sau qua kiểm soát thay đổi." }
      ],
      a: 3,
      exp: "Đáp án đúng: ghi nhận quyết định có xác nhận, rà soát ngắn thường xuyên và kiểm soát thay đổi tạo sự rõ ràng mà vẫn hợp tác. Ngừng nhận ý kiến là cứng nhắc, bỏ qua nhu cầu thật của bên liên quan. Thực hiện mọi chỉ dẫn mới ngay làm phạm vi phình to không kiểm soát. Nhờ quản lý thay bà mà chưa trao đổi là leo thang quá sớm và làm hỏng quan hệ."
    },
    {
      id: "P107", domain: "people", area: "stakeholder", topic: "Bất đồng công khai giữa các lãnh đạo",
      q: {
        en: "During sprint planning, the Product Owner and the sponsor start arguing openly about the release date, and the team looks uncomfortable. What should you do?",
        vi: "Trong buổi sprint planning, Product Owner và nhà tài trợ bắt đầu tranh cãi công khai về ngày phát hành, và nhóm tỏ ra khó xử. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Ask the team to choose between the two proposed release dates by taking a vote.", vi: "Yêu cầu nhóm chọn giữa hai ngày phát hành được đề xuất bằng cách bỏ phiếu." },
        { en: "Stay silent and let them finish, since leaders should be free to resolve their differences in public.", vi: "Giữ im lặng và để họ nói hết vì lãnh đạo nên được tự do giải quyết khác biệt công khai." },
        { en: "Pause the meeting politely, help the leaders align privately on the release goal, and resume planning.", vi: "Tạm dừng buổi họp lịch sự, giúp các lãnh đạo thống nhất riêng về mục tiêu phát hành rồi tiếp tục lập kế hoạch." },
        { en: "Dismiss the sponsor from the meeting and ask the Product Owner to continue the planning alone.", vi: "Mời nhà tài trợ rời cuộc họp và đề nghị Product Owner tiếp tục lập kế hoạch một mình." }
      ],
      a: 2,
      exp: "Đáp án đúng: Scrum Master bảo vệ nhóm và điều phối: tạm dừng, để các lãnh đạo thống nhất riêng mục tiêu phát hành rồi quay lại lập kế hoạch. Bỏ phiếu để nhóm chọn đẩy trách nhiệm quyết định sang người không có thẩm quyền. Im lặng để mâu thuẫn diễn ra trước nhóm làm giảm an toàn tâm lý và lãng phí thời gian. Mời nhà tài trợ ra ngoài là thiếu tôn trọng và không giải quyết bất đồng."
    },
    {
      id: "P108", domain: "people", area: "stakeholder", topic: "Tận dụng người ủng hộ (champion)",
      q: {
        en: "A respected department head strongly supports your project, while several of his peers are undecided. How can you BEST use this support?",
        vi: "Một trưởng phòng được kính trọng ủng hộ mạnh mẽ dự án, trong khi nhiều đồng nghiệp ngang cấp của ông còn lưỡng lự. Anh/chị tận dụng sự ủng hộ này tốt nhất bằng cách nào?"
      },
      opts: [
        { en: "Rely on him to persuade his peers and stop planning your own engagement activities with them.", vi: "Dựa vào ông để thuyết phục đồng nghiệp và ngừng lập các hoạt động gắn kết riêng với họ." },
        { en: "Ask him to share his experience with peers, while you still engage each peer on their own concerns.", vi: "Đề nghị ông chia sẻ trải nghiệm với đồng nghiệp, trong khi anh/chị vẫn làm việc với từng người về mối lo riêng của họ." },
        { en: "Promise him extra features in return so that he continues to advocate for the project to others.", vi: "Hứa thêm tính năng cho ông để đổi lại việc ông tiếp tục ủng hộ dự án với người khác." },
        { en: "Keep his support quiet so the peers do not feel pressured by seeing who the project allies are.", vi: "Giữ kín sự ủng hộ của ông để các đồng nghiệp không bị áp lực khi thấy ai là đồng minh của dự án." }
      ],
      a: 1,
      exp: "Đáp án đúng: người ủng hộ (champion) có thể chia sẻ kinh nghiệm để tăng uy tín, nhưng PM vẫn phải gắn kết trực tiếp từng bên liên quan theo mối quan tâm riêng. Dựa hoàn toàn vào ông và ngừng lập kế hoạch gắn kết là đẩy trách nhiệm quản lý bên liên quan đi. Hứa thêm tính năng để đổi sự ủng hộ làm phạm vi thay đổi ngoài kiểm soát và thiếu đạo đức. Giấu sự ủng hộ bỏ phí nguồn ảnh hưởng tích cực."
    },
    {
      id: "P109", domain: "people", area: "stakeholder", topic: "Tiếp cận người dùng cuối thực sự",
      q: {
        en: "Sprint review attendees are always managers, and end users have never seen the product. After release, users complain that it does not fit their daily work. What should you do NEXT?",
        vi: "Người dự sprint review luôn là các quản lý, còn người dùng cuối chưa từng thấy sản phẩm. Sau phát hành, người dùng phàn nàn rằng nó không phù hợp công việc hằng ngày. Bước tiếp theo nên làm gì?"
      },
      opts: [
        { en: "Hold direct sessions with sample end users, feed findings into the backlog, and invite them to future reviews.", vi: "Tổ chức các buổi làm việc trực tiếp với nhóm người dùng cuối mẫu, đưa phát hiện vào backlog và mời họ dự các buổi review sau." },
        { en: "Tell users to send their complaints through the managers, since the managers approved all the increments earlier.", vi: "Bảo người dùng gửi phàn nàn qua các quản lý vì các quản lý đã chấp nhận tất cả các increment trước đó." },
        { en: "Close the complaints as out of scope, because the managers formally accepted every increment during the reviews.", vi: "Đóng các phàn nàn vì ngoài phạm vi, do các quản lý đã chính thức chấp nhận mọi increment trong các buổi review." },
        { en: "Stop development until all users have been trained on the product exactly as it was delivered to them.", vi: "Dừng phát triển cho đến khi mọi người dùng được đào tạo về sản phẩm đúng như đã giao cho họ." }
      ],
      a: 0,
      exp: "Đáp án đúng: người dùng cuối là bên liên quan quan trọng bị bỏ sót; cần gặp trực tiếp, đưa nhu cầu thật vào backlog và mời họ vào các buổi review sau. Chuyển phàn nàn qua quản lý giữ nguyên khoảng cách thông tin. Đóng phàn nàn vì quản lý đã duyệt bỏ qua giá trị thật cho người dùng. Dừng phát triển để đào tạo là xử lý triệu chứng, sản phẩm vẫn không khớp công việc của họ."
    },
    {
      id: "P110", domain: "people", area: "stakeholder", topic: "Khiếu nại chính thức từ bên liên quan",
      q: {
        en: "A customer stakeholder sends a formal written complaint stating that a deliverable does not meet the agreed specification. What should you do?",
        vi: "Một bên liên quan phía khách hàng gửi khiếu nại chính thức bằng văn bản rằng một sản phẩm bàn giao không đạt đặc tả đã thỏa thuận. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Reply that the deliverable was already accepted internally and ask the customer to withdraw the complaint.", vi: "Trả lời rằng sản phẩm đã được chấp nhận nội bộ và đề nghị khách hàng rút lại khiếu nại." },
        { en: "Log it in the issue log, assign an owner, check the claim against the baseline, and reply with a plan.", vi: "Ghi vào sổ vấn đề, giao người phụ trách, kiểm tra khiếu nại so với đường cơ sở và phản hồi bằng kế hoạch." },
        { en: "Fix the deliverable immediately without checking the specification, to protect the customer relationship.", vi: "Sửa sản phẩm ngay mà không kiểm tra đặc tả để bảo vệ quan hệ với khách hàng." },
        { en: "Forward the complaint to the legal department and stop all communication until they have replied.", vi: "Chuyển khiếu nại cho phòng pháp chế và ngừng mọi liên lạc cho đến khi họ phản hồi." }
      ],
      a: 1,
      exp: "Đáp án đúng: khiếu nại là vấn đề (issue) cần ghi nhận, giao người xử lý, phân tích dựa trên đường cơ sở và phản hồi bằng kế hoạch cụ thể. Bảo khách rút khiếu nại là phòng thủ và làm mất niềm tin. Sửa ngay mà không kiểm tra đặc tả có thể sửa sai chỗ hoặc làm tăng phạm vi. Chuyển pháp chế và ngừng liên lạc là leo thang quá sớm, bỏ rơi bên liên quan."
    },
    {
      id: "P111", domain: "people", area: "stakeholder", topic: "Báo cáo hợp nhất trong mô hình lai",
      q: {
        en: "Your program has a hardware workstream on a phased plan and a software workstream in two-week sprints. The steering committee is confused by the two different progress reports. What is the BEST approach?",
        vi: "Chương trình của anh/chị có luồng phần cứng theo kế hoạch tuần tự và luồng phần mềm theo sprint hai tuần. Ban chỉ đạo bối rối trước hai loại báo cáo tiến độ khác nhau. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Agree with the committee on one consolidated view linking milestones and sprint outcomes to business goals.", vi: "Thống nhất với ban chỉ đạo một góc nhìn hợp nhất liên kết cột mốc và kết quả sprint với cùng mục tiêu kinh doanh." },
        { en: "Force the software team to report in phase percentages so that everything looks the same to the whole committee.", vi: "Buộc nhóm phần mềm báo cáo theo phần trăm giai đoạn để mọi thứ trông giống nhau với toàn bộ ban chỉ đạo." },
        { en: "Send both reports as they are and let committee members work out the connection between them on their own.", vi: "Gửi cả hai báo cáo như hiện có và để các thành viên ban chỉ đạo tự tìm mối liên hệ giữa chúng." },
        { en: "Report only the hardware workstream, since it is the one that has a formal approved baseline and milestones.", vi: "Chỉ báo cáo luồng phần cứng vì đó là luồng có đường cơ sở được duyệt chính thức và các cột mốc." }
      ],
      a: 0,
      exp: "Đáp án đúng: trong cách tiếp cận lai (hybrid), cần một góc nhìn hợp nhất, thống nhất với bên liên quan, nối cột mốc của kế hoạch tuần tự với kết quả sprint theo cùng mục tiêu kinh doanh. Ép nhóm agile báo cáo theo phần trăm giai đoạn làm sai lệch tiến độ thực. Gửi hai báo cáo rời để người nhận tự suy luận là thiếu trách nhiệm truyền thông. Bỏ báo cáo luồng phần mềm làm ban chỉ đạo thiếu thông tin về một nửa chương trình."
    },
    {
      id: "R143", domain: "people", area: "stakeholder", topic: "Thời điểm xác định bên liên quan",
      q: {
        en: "In a predictive project, when should the Identify Stakeholders process be performed?",
        vi: "Trong dự án theo phương pháp dự đoán (predictive), quy trình Xác định bên liên quan (Identify Stakeholders) nên được thực hiện khi nào?"
      },
      opts: [
        { en: "Only once during initiating, because the register is a baseline that should not change afterwards.", vi: "Chỉ một lần trong khởi động vì sổ đăng ký là đường cơ sở và không nên thay đổi sau đó." },
        { en: "Only after the project management plan is approved, when the team knows the scope in detail.", vi: "Chỉ sau khi kế hoạch quản lý dự án được duyệt, khi nhóm đã biết chi tiết phạm vi." },
        { en: "Only when a stakeholder raises an issue that clearly affects the schedule, cost or scope.", vi: "Chỉ khi một bên liên quan nêu vấn đề ảnh hưởng rõ ràng đến tiến độ, chi phí hoặc phạm vi." },
        { en: "Early in the project and again regularly, such as at phase ends or when scope or context changes.", vi: "Sớm trong dự án và lặp lại định kỳ, như ở cuối giai đoạn hoặc khi phạm vi hay bối cảnh thay đổi." }
      ],
      a: 3,
      exp: "Đáp án đúng: Xác định bên liên quan bắt đầu từ khởi động (dựa trên điều lệ) và được lặp lại suốt vòng đời, đặc biệt khi chuyển giai đoạn hoặc khi phạm vi, bối cảnh thay đổi. Chỉ làm một lần là sai vì sổ đăng ký không phải đường cơ sở và bên liên quan thay đổi theo thời gian. Chờ đến sau khi kế hoạch được duyệt là quá muộn, vì kế hoạch cần thông tin bên liên quan. Chỉ làm khi có vấn đề là bị động."
    },
    {
      id: "R144", domain: "people", area: "stakeholder", topic: "Ma trận đánh giá gắn kết",
      q: {
        en: "The stakeholder engagement assessment matrix shows that a key user group is currently unaware but needs to be supportive. What does this show, and what is the next step?",
        vi: "Ma trận đánh giá gắn kết bên liên quan cho thấy một nhóm người dùng chủ chốt hiện đang chưa biết (unaware) nhưng cần ở mức ủng hộ (supportive). Điều này cho thấy gì và bước tiếp theo là gì?"
      },
      opts: [
        { en: "The group is a low priority, so record the result and keep the engagement level unchanged.", vi: "Nhóm có độ ưu tiên thấp nên ghi nhận kết quả và giữ nguyên mức gắn kết." },
        { en: "The gap is a risk to be accepted, so the project should avoid contacting the group directly.", vi: "Khoảng cách là rủi ro cần chấp nhận nên dự án tránh liên hệ trực tiếp với nhóm." },
        { en: "A gap between current and desired engagement, so plan communication and actions that close it.", vi: "Một khoảng cách giữa mức gắn kết hiện tại và mong muốn, nên lập kế hoạch truyền thông và hành động để thu hẹp." },
        { en: "A scope problem, so remove the requirements of this user group from the project baseline.", vi: "Một vấn đề phạm vi nên loại các yêu cầu của nhóm người dùng này khỏi đường cơ sở dự án." }
      ],
      a: 2,
      exp: "Đáp án đúng: ma trận đánh giá gắn kết so sánh mức hiện tại (C) với mức mong muốn (D); khoảng cách cần được thu hẹp bằng các hoạt động truyền thông và gắn kết trong kế hoạch gắn kết bên liên quan. Coi nhóm là ưu tiên thấp và giữ nguyên bỏ qua việc họ cần ở mức ủng hộ. Chấp nhận khoảng cách và tránh liên hệ làm tăng rủi ro bị phản đối. Loại yêu cầu khỏi đường cơ sở là xử lý sai bản chất, đây không phải vấn đề phạm vi."
    },
    {
      id: "R145", domain: "people", area: "stakeholder", topic: "Mô hình nổi bật (salience)",
      q: {
        en: "In the salience model, a stakeholder has both power and legitimacy but no urgency. How is this stakeholder classified?",
        vi: "Trong mô hình nổi bật (salience model), một bên liên quan có cả quyền lực và tính chính danh nhưng không có tính cấp bách. Bên liên quan này được phân loại là gì?"
      },
      opts: [
        { en: "Dormant: holds only power, so the stakeholder is monitored with minimal communication and effort.", vi: "Dormant (tiềm ẩn): chỉ có quyền lực nên được theo dõi với mức giao tiếp và công sức tối thiểu." },
        { en: "Dangerous: holds power and urgency but lacks legitimacy, so the stakeholder may use coercive means.", vi: "Dangerous (nguy hiểm): có quyền lực và cấp bách nhưng thiếu tính chính danh nên có thể dùng biện pháp cưỡng chế." },
        { en: "Dependent: holds legitimacy and urgency but lacks power, so the stakeholder relies on others to act.", vi: "Dependent (phụ thuộc): có tính chính danh và cấp bách nhưng thiếu quyền lực nên dựa vào người khác để hành động." },
        { en: "Dominant: holds power and legitimacy, so the stakeholder has real influence and expects engagement.", vi: "Dominant (chi phối): có quyền lực và tính chính danh nên có ảnh hưởng thực sự và kỳ vọng được gắn kết." }
      ],
      a: 3,
      exp: "Đáp án đúng: mô hình nổi bật dùng ba thuộc tính quyền lực, tính chính danh và tính cấp bách; quyền lực cộng chính danh mà không cấp bách là bên liên quan chi phối (dominant). Dormant chỉ có quyền lực. Dangerous có quyền lực và cấp bách nhưng thiếu chính danh. Dependent có chính danh và cấp bách nhưng thiếu quyền lực. Nếu có đủ cả ba thuộc tính thì đó là bên liên quan quyết định (definitive)."
    },
    {
      id: "B21", domain: "business", area: "stakeholder", topic: "Cơ quan quản lý là bên liên quan",
      q: {
        en: "Your project will change how customer data is processed, and the data protection authority requires consultation for such changes. The sponsor says consultation would delay the launch. What should you do?",
        vi: "Dự án của anh/chị sẽ thay đổi cách xử lý dữ liệu khách hàng, và cơ quan bảo vệ dữ liệu yêu cầu tham vấn với các thay đổi như vậy. Nhà tài trợ nói việc tham vấn sẽ làm chậm ngày ra mắt. Anh/chị nên làm gì?"
      },
      opts: [
        { en: "Launch on schedule and consult the authority afterwards, because the change is only a limited pilot run.", vi: "Ra mắt đúng hạn và tham vấn cơ quan sau, vì thay đổi chỉ là một đợt chạy thí điểm giới hạn." },
        { en: "Assess the requirement, build the consultation into the plan, and tell the sponsor the impact and options.", vi: "Đánh giá yêu cầu, đưa việc tham vấn vào kế hoạch và báo nhà tài trợ về tác động và các phương án." },
        { en: "Quietly modify the data processing design so that it falls outside the scope of the new rules and avoid consultation.", vi: "Âm thầm sửa thiết kế xử lý dữ liệu để nó nằm ngoài phạm vi của quy định mới và tránh phải tham vấn." },
        { en: "Ask the sponsor to decide whether the rules apply to the project, and follow whatever decision is made.", vi: "Đề nghị nhà tài trợ quyết định quy định có áp dụng cho dự án hay không và làm theo quyết định đó." }
      ],
      a: 1,
      exp: "Đáp án đúng: cơ quan quản lý là bên liên quan bên ngoài, tuân thủ là bắt buộc; PM đánh giá yêu cầu, đưa tham vấn vào kế hoạch và minh bạch với nhà tài trợ về tác động và lựa chọn. Ra mắt trước rồi tham vấn sau là vi phạm quy định, dù chỉ là thí điểm. Âm thầm sửa thiết kế để né quy định là thiếu trung thực và nguy cơ pháp lý. Để nhà tài trợ tự quyết mà không có phân tích tuân thủ chuyển rủi ro sang người thiếu thông tin chuyên môn."
    },
  // ===================== CÂU CHỌN NHIỀU ĐÁP ÁN (04/12/2026): a là mảng vị trí đúng =====================
    {
      id: "P129", domain: "people", area: "stakeholder", topic: "Bên liên quan vắng mặt ở sprint review",
      q: {
        en: "In a Scrum project, a key business stakeholder has missed the last four sprint reviews and then complained that the product does not match her needs. Which THREE actions should the project manager take to re-engage her? (Choose THREE.)",
        vi: "Trong một dự án Scrum, một bên liên quan nghiệp vụ quan trọng đã vắng bốn buổi sprint review liên tiếp rồi phàn nàn rằng sản phẩm không đúng nhu cầu của bà. Quản lý dự án nên thực hiện BA hành động nào để gắn kết lại với bà? (Chọn BA.)"
      },
      opts: [
        { en: "Ask her which time and format would let her give feedback regularly, and adjust the review schedule where possible.", vi: "Hỏi bà khung giờ và hình thức nào giúp bà góp ý đều đặn, và điều chỉnh lịch review nếu có thể." },
        { en: "Share a short recorded demo and a written summary after each review so she can respond asynchronously.", vi: "Chia sẻ video demo ngắn và bản tóm tắt sau mỗi buổi review để bà phản hồi không đồng bộ." },
        { en: "Link each review's content to the outcomes she cares about so her attendance has a clear purpose.", vi: "Gắn nội dung mỗi buổi review với kết quả bà quan tâm để việc tham dự có mục đích rõ ràng." },
        { en: "Show her the product only at the final release, so that review time is not wasted on her availability.", vi: "Chỉ cho bà xem sản phẩm ở bản phát hành cuối, để thời gian review không bị lãng phí vì lịch của bà." },
        { en: "Ask the sponsor to issue a directive making sprint review attendance mandatory for all stakeholders.", vi: "Đề nghị nhà tài trợ ra chỉ thị bắt buộc mọi bên liên quan phải dự sprint review." },
        { en: "Drop her from the invitation list and let the team assume what she needs from earlier feedback.", vi: "Bỏ bà khỏi danh sách mời và để nhóm tự suy đoán nhu cầu của bà từ các phản hồi trước đó." }
      ],
      a: [0, 1, 2],
      exp: "Câu hỏi yêu cầu chọn đủ BA đáp án đúng. Đúng: hỏi bà về thời gian và hình thức phù hợp, gửi bản demo ghi hình kèm tóm tắt để phản hồi không đồng bộ, và gắn nội dung review với kết quả bà quan tâm. Cả ba cách đều tìm hiểu nhu cầu của bên liên quan và giảm rào cản tham gia, đúng tinh thần gắn kết (engagement) trong agile. Chỉ cho xem ở bản phát hành cuối làm mất vòng phản hồi sớm, đi ngược nguyên tắc agile. Yêu cầu nhà tài trợ ra chỉ thị bắt buộc là leo thang quá sớm trong khi chưa tìm hiểu nguyên nhân. Bỏ bà khỏi danh sách mời rồi tự suy đoán nhu cầu làm lặp lại đúng vấn đề đã gây ra phàn nàn."
    },
    {
      id: "P130", domain: "people", area: "stakeholder", topic: "Ma trận đánh giá mức gắn kết",
      q: {
        en: "A project manager uses a stakeholder engagement assessment matrix to plan engagement for a construction-permit project. Which TWO uses of the matrix are appropriate? (Choose TWO.)",
        vi: "Một quản lý dự án dùng ma trận đánh giá mức độ gắn kết của bên liên quan để lên kế hoạch gắn kết cho dự án xin giấy phép xây dựng. Hai cách dùng nào của ma trận là phù hợp? (Chọn HAI.)"
      },
      opts: [
        { en: "Record each stakeholder's current and desired engagement level to reveal where gaps exist.", vi: "Ghi lại mức gắn kết hiện tại và mong muốn của từng bên liên quan để thấy chỗ nào còn khoảng cách." },
        { en: "Prioritise engagement actions for stakeholders whose current level is furthest from the desired level.", vi: "Ưu tiên các hành động gắn kết cho những bên liên quan có mức hiện tại cách xa mức mong muốn nhất." },
        { en: "Calculate each stakeholder's schedule float to decide whose approvals are needed on the critical path.", vi: "Tính độ trễ cho phép (float) của từng bên liên quan để quyết định phê duyệt của ai nằm trên đường găng." },
        { en: "Replace the communications management plan, since the matrix already defines every report and meeting.", vi: "Thay thế kế hoạch quản lý giao tiếp, vì ma trận đã quy định mọi báo cáo và cuộc họp." },
        { en: "Document each stakeholder's contractual obligations and the penalties for missing approval dates.", vi: "Ghi lại nghĩa vụ hợp đồng của từng bên liên quan và mức phạt khi trễ hạn phê duyệt." }
      ],
      a: [0, 1],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Ma trận đánh giá mức gắn kết so sánh mức hiện tại (C) với mức mong muốn (D) của từng bên liên quan (không biết, kháng cự, trung lập, ủng hộ, dẫn dắt), nhờ đó thấy khoảng cách và ưu tiên hành động cho những người lệch nhiều nhất. Float là khái niệm của tiến độ, áp dụng cho hoạt động chứ không cho bên liên quan. Ma trận không thay thế kế hoạch quản lý giao tiếp, vì nó không quy định báo cáo hay cuộc họp nào. Nghĩa vụ hợp đồng và tiền phạt thuộc về hợp đồng, không phải nội dung của ma trận này."
    },
    {
      id: "P131", domain: "people", area: "stakeholder", topic: "Mô hình salience",
      q: {
        en: "For a regulated product launch, a project manager prioritises stakeholders with the salience model and has already rated each stakeholder's power. Which TWO additional attributes does the model use? (Choose TWO.)",
        vi: "Với một đợt ra mắt sản phẩm chịu quản lý của cơ quan chức năng, quản lý dự án xếp thứ tự ưu tiên bên liên quan bằng mô hình salience và đã đánh giá quyền lực (power) của từng người. Mô hình còn dùng HAI thuộc tính bổ sung nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Urgency: how strongly the stakeholder needs immediate attention to their claim or demand.", vi: "Tính cấp bách (urgency): mức độ bên liên quan cần được chú ý ngay đến yêu sách hoặc đòi hỏi của họ." },
        { en: "Interest: how much the stakeholder personally cares about the project outcome.", vi: "Mức quan tâm (interest): mức độ cá nhân bên liên quan để tâm đến kết quả dự án." },
        { en: "Impact: how much the stakeholder's own work will change if the project succeeds.", vi: "Tác động (impact): mức độ công việc của chính bên liên quan thay đổi nếu dự án thành công." },
        { en: "Attitude: whether the stakeholder is supportive of, or resistant to, the project.", vi: "Thái độ (attitude): bên liên quan ủng hộ hay kháng cự dự án." },
        { en: "Legitimacy: how appropriate the stakeholder's involvement and claim on the project is.", vi: "Tính chính đáng (legitimacy): mức độ phù hợp của việc tham gia và yêu sách của bên liên quan đối với dự án." }
      ],
      a: [0, 4],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Mô hình salience phân loại bên liên quan theo ba thuộc tính: quyền lực (power), tính cấp bách (urgency) và tính chính đáng (legitimacy). Đề đã cho sẵn quyền lực nên hai thuộc tính còn lại là urgency và legitimacy. Mức quan tâm (interest) thuộc lưới quyền lực/quan tâm, không phải mô hình salience. Tác động (impact) thuộc lưới ảnh hưởng/tác động. Thái độ (attitude) được dùng khi đánh giá mức gắn kết, không phải một trục của salience."
    },
    {
      id: "P132", domain: "people", area: "resource", topic: "Khen thưởng và ghi nhận",
      q: {
        en: "A project manager designs a recognition and rewards plan for an international project team. Which THREE principles should guide the plan? (Choose THREE.)",
        vi: "Một quản lý dự án thiết kế kế hoạch khen thưởng và ghi nhận cho nhóm dự án quốc tế. Nên dựa vào BA nguyên tắc nào? (Chọn BA.)"
      },
      opts: [
        { en: "Reward behaviours that support the project objectives and that team members can actually influence.", vi: "Thưởng cho các hành vi hỗ trợ mục tiêu dự án và thành viên thực sự có thể tác động được." },
        { en: "Offer a single top-performer prize so team members compete, which raises everyone's output.", vi: "Đặt một giải duy nhất cho người xuất sắc nhất để các thành viên cạnh tranh, từ đó nâng năng suất của mọi người." },
        { en: "Apply the same form of recognition to everyone, ignoring cultural preferences, to keep treatment consistent.", vi: "Áp dụng cùng một hình thức ghi nhận cho tất cả, bỏ qua sở thích văn hóa, để đối xử nhất quán." },
        { en: "Make rewards attainable by every team member, so one person's success does not reduce another's chance.", vi: "Làm cho phần thưởng ai cũng có thể đạt được, để thành công của người này không làm giảm cơ hội của người khác." },
        { en: "Account for cultural norms, such as whether public individual praise or group recognition is valued.", vi: "Tính đến chuẩn mực văn hóa, chẳng hạn khen công khai cá nhân hay ghi nhận tập thể được coi trọng hơn." },
        { en: "Hold all recognition until project closure so the rewards are tied to the final results only.", vi: "Dồn mọi ghi nhận đến lúc đóng dự án để phần thưởng chỉ gắn với kết quả cuối cùng." }
      ],
      a: [0, 3, 4],
      exp: "Câu hỏi yêu cầu chọn đủ BA đáp án đúng. Khen thưởng hiệu quả khi gắn với hành vi hỗ trợ mục tiêu dự án và nằm trong tầm kiểm soát của thành viên, khi ai cũng có thể đạt được (win-win) và khi tính đến khác biệt văn hóa. Giải duy nhất cho một người tạo ra thế thắng-thua (win-lose), làm giảm tinh thần hợp tác của nhóm. Áp dụng một hình thức cho mọi người bất chấp văn hóa có thể khiến người nhận thấy khó chịu hoặc không được trân trọng. Dồn ghi nhận đến lúc đóng dự án làm mất tác dụng khích lệ, vì ghi nhận cần kịp thời trong suốt vòng đời dự án."
    },
    {
      id: "P133", domain: "process", area: "resource", topic: "Nhân sự dùng chung với vận hành",
      q: {
        en: "Several members of a project team will spend half of their time on operational support for their functional manager. How should the project manager plan their availability? (Choose TWO.)",
        vi: "Một số thành viên nhóm dự án sẽ dành một nửa thời gian hỗ trợ vận hành cho quản lý chức năng của họ. Quản lý dự án nên lập kế hoạch về khả năng sẵn sàng của họ như thế nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Plan each shared member at full capacity in the schedule and let the functional manager reconcile it later.", vi: "Lập lịch với mỗi thành viên dùng chung ở công suất 100% và để quản lý chức năng điều chỉnh sau." },
        { en: "Agree committed availability with the functional managers and capture it in the resource calendars.", vi: "Thỏa thuận với các quản lý chức năng về mức sẵn sàng cam kết và ghi vào lịch nguồn lực (resource calendars)." },
        { en: "Wait until overallocation delays the work, then ask for extra budget to hire contractors.", vi: "Chờ đến khi quá tải nguồn lực gây chậm việc rồi mới xin thêm ngân sách thuê nhân sự ngoài." },
        { en: "Keep availability informal, so functional managers feel free to reassign people whenever they wish.", vi: "Để khả năng sẵn sàng ở dạng không chính thức, để các quản lý chức năng thoải mái điều động người khi muốn." },
        { en: "Review a resource histogram while scheduling to spot overallocated periods and level them early.", vi: "Xem biểu đồ nguồn lực (resource histogram) khi lập lịch để phát hiện giai đoạn quá tải và cân bằng sớm." }
      ],
      a: [1, 4],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Cần thỏa thuận mức sẵn sàng cam kết với quản lý chức năng và ghi vào lịch nguồn lực, đồng thời dùng biểu đồ nguồn lực để phát hiện sớm giai đoạn quá tải rồi cân bằng nguồn lực. Lập lịch ở công suất 100% bỏ qua thực tế người đó chỉ còn một nửa thời gian nên lịch sẽ sai ngay từ đầu. Chờ đến khi chậm việc mới xin thêm tiền là bị động, thay vì xử lý trong khâu lập kế hoạch. Để khả năng sẵn sàng không chính thức làm mất cơ sở dự báo và dễ gây xung đột giữa dự án và vận hành."
    },
    {
      id: "P134", domain: "people", area: "communications", topic: "Xác nhận thông điệp được hiểu",
      q: {
        en: "A project manager sends complex change instructions to a distributed team and later finds that two groups interpreted them differently. Which THREE practices will best ensure messages are understood in future? (Choose THREE.)",
        vi: "Một quản lý dự án gửi hướng dẫn thay đổi phức tạp cho nhóm làm việc phân tán rồi phát hiện hai nhóm hiểu khác nhau. Ba thực hành nào giúp đảm bảo thông điệp được hiểu đúng trong tương lai? (Chọn BA.)"
      },
      opts: [
        { en: "Send every message to the full distribution list so that nobody can say they were not informed.", vi: "Gửi mọi thông điệp cho toàn bộ danh sách phân phối để không ai nói là mình không được thông báo." },
        { en: "Ask recipients to paraphrase critical instructions, and clarify any differences in understanding.", vi: "Yêu cầu người nhận diễn đạt lại các chỉ dẫn quan trọng bằng lời của họ và làm rõ chỗ hiểu khác nhau." },
        { en: "Treat the absence of questions after a message as confirmation that the instructions were understood.", vi: "Coi việc không có câu hỏi sau thông điệp là xác nhận rằng chỉ dẫn đã được hiểu." },
        { en: "Choose the medium by message complexity, using a short call or meeting for nuanced instructions.", vi: "Chọn phương tiện theo độ phức tạp của thông điệp, dùng cuộc gọi hoặc họp ngắn cho các chỉ dẫn tinh tế." },
        { en: "Use the same technical wording for every audience so the message stays consistent and precise.", vi: "Dùng cùng một cách diễn đạt kỹ thuật cho mọi đối tượng để thông điệp nhất quán và chính xác." },
        { en: "Follow up verbal agreements with a brief written confirmation that recipients can check and correct.", vi: "Sau các thỏa thuận bằng lời, gửi xác nhận bằng văn bản ngắn để người nhận kiểm tra và chỉnh lại." }
      ],
      a: [1, 3, 5],
      exp: "Câu hỏi yêu cầu chọn đủ BA đáp án đúng. Trong mô hình giao tiếp, người nhận phải giải mã đúng thông điệp, nên cần phản hồi (feedback) như nhờ diễn đạt lại, chọn phương tiện hợp với độ phức tạp, và xác nhận bằng văn bản sau trao đổi miệng. Gửi cho cả danh sách chỉ làm tăng nhiễu, không bảo đảm hiểu đúng. Cho rằng im lặng nghĩa là đã hiểu là sai, vì người nhận có thể hiểu nhầm mà không nhận ra. Dùng chung cách diễn đạt kỹ thuật cho mọi đối tượng bỏ qua khác biệt về nền tảng và trình độ của người nhận."
    },
    {
      id: "P135", domain: "people", area: "communications", topic: "Bảng thông tin trực quan",
      q: {
        en: "A co-located agile team wants its sprint progress to be transparent to visitors and stakeholders without scheduling extra meetings. Which TWO characteristics make an information radiator effective? (Choose TWO.)",
        vi: "Một nhóm agile làm việc cùng chỗ muốn tiến độ sprint minh bạch với khách ghé thăm và các bên liên quan mà không phải thêm cuộc họp. Hai đặc điểm nào làm cho bảng thông tin trực quan (information radiator) hiệu quả? (Chọn HAI.)"
      },
      opts: [
        { en: "It holds detailed narrative status reports, which are issued only to the sponsor once a month.", vi: "Nó chứa các báo cáo tình hình diễn giải chi tiết, chỉ phát hành cho nhà tài trợ mỗi tháng một lần." },
        { en: "It sits behind a login on the project server, visible only to approved team members and managers.", vi: "Nó nằm sau màn hình đăng nhập trên máy chủ dự án, chỉ thành viên nhóm và quản lý được duyệt mới xem được." },
        { en: "It is refreshed by the project manager before steering meetings, so the figures shown look polished.", vi: "Nó được quản lý dự án làm mới trước các buổi họp ban chỉ đạo để số liệu hiển thị trông gọn gàng." },
        { en: "It is placed where people pass by, and shows progress clearly enough to be understood at a glance.", vi: "Nó được đặt nơi mọi người đi ngang qua và thể hiện tiến độ đủ rõ để hiểu ngay chỉ bằng một cái nhìn." },
        { en: "It is updated by the team as work changes, so it always reflects the current state of the work.", vi: "Nó được nhóm cập nhật khi công việc thay đổi nên luôn phản ánh tình trạng hiện tại của công việc." }
      ],
      a: [3, 4],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Bảng thông tin trực quan hiệu quả khi đặt ở nơi dễ thấy, đọc nhanh chỉ bằng một cái nhìn và được nhóm cập nhật liên tục để luôn phản ánh hiện trạng. Báo cáo diễn giải dài gửi hằng tháng cho nhà tài trợ là giao tiếp đẩy, không phải bảng trực quan. Đặt sau màn hình đăng nhập làm mất tính tự nhiên, ai đi ngang cũng thấy. Chỉ làm mới trước buổi họp ban chỉ đạo khiến thông tin lỗi thời phần lớn thời gian và mang tính trình diễn."
    },
    {
      id: "P136", domain: "process", area: "integration", topic: "Họp rà soát cuối giai đoạn",
      q: {
        en: "A project manager is preparing the steering committee for the end-of-phase review of a predictive project. The committee must decide whether the project moves to the next phase. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Quản lý dự án đang chuẩn bị cho ban chỉ đạo buổi rà soát cuối giai đoạn của một dự án dự đoán (predictive). Ban chỉ đạo phải quyết định dự án có sang giai đoạn tiếp theo hay không. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Present deliverable acceptance status and performance against baselines, including the variances and their causes.", vi: "Trình bày tình trạng nghiệm thu sản phẩm và kết quả so với đường cơ sở, gồm cả các chênh lệch và nguyên nhân." },
        { en: "Skip the review when the phase finished on schedule, because the committee has no decisions to make.", vi: "Bỏ qua buổi rà soát khi giai đoạn xong đúng tiến độ, vì ban chỉ đạo không có quyết định nào cần đưa ra." },
        { en: "Present only the favourable results first, and disclose variances after the next phase has started.", vi: "Chỉ trình bày kết quả thuận lợi trước và công bố các chênh lệch sau khi giai đoạn tiếp theo đã bắt đầu." },
        { en: "Ask the committee for an explicit decision to continue, modify or stop, and record it formally.", vi: "Đề nghị ban chỉ đạo ra quyết định rõ ràng là tiếp tục, điều chỉnh hay dừng, và ghi nhận chính thức." },
        { en: "Request approval of scope changes already built during the phase, as a routine part of the gate.", vi: "Xin phê duyệt các thay đổi phạm vi đã được làm trong giai đoạn, như một phần thường lệ của cổng rà soát." }
      ],
      a: [0, 3],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Rà soát cuối giai đoạn cần thông tin minh bạch và đầy đủ (nghiệm thu, so với đường cơ sở, chênh lệch và nguyên nhân) để ban chỉ đạo ra quyết định, và quyết định tiếp tục, điều chỉnh hay dừng phải được ghi nhận chính thức. Bỏ qua buổi rà soát chỉ vì đúng tiến độ làm mất cơ hội kiểm soát giá trị và rủi ro. Che giấu chênh lệch là thiếu trung thực và làm sai lệch quyết định. Xin phê duyệt hợp thức hóa các thay đổi phạm vi đã làm sẵn là vi phạm kiểm soát thay đổi, vì thay đổi phải được duyệt trước khi thực hiện."
    },
    {
      id: "P137", domain: "people", area: "quality", topic: "Chất lượng là trách nhiệm chung",
      q: {
        en: "An agile team's escaped defects keep rising as release dates approach. The project manager wants quality to become a shared responsibility. Which TWO actions will best support that? (Choose TWO.)",
        vi: "Số lỗi lọt ra môi trường thật của một nhóm agile cứ tăng khi gần ngày phát hành. Quản lý dự án muốn chất lượng trở thành trách nhiệm chung. Hai hành động nào hỗ trợ tốt nhất? (Chọn HAI.)"
      },
      opts: [
        { en: "Make the QA specialist the only owner of quality and have that person inspect every item before release.", vi: "Giao chuyên viên QA làm người duy nhất chịu trách nhiệm chất lượng và kiểm tra mọi hạng mục trước khi phát hành." },
        { en: "Build peer reviews or pairing into the daily workflow so defects are found while work is under way.", vi: "Đưa review chéo hoặc làm việc theo cặp vào quy trình hằng ngày để lỗi được phát hiện ngay khi đang làm." },
        { en: "Publish a ranking of developers by defects traced to their code to motivate more careful work.", vi: "Công bố bảng xếp hạng lập trình viên theo số lỗi truy về mã của họ để thúc đẩy làm việc cẩn thận hơn." },
        { en: "Run blameless root-cause reviews of escaped defects and turn the findings into process improvements.", vi: "Tổ chức các buổi phân tích nguyên nhân gốc không quy lỗi cho lỗi lọt và biến kết quả thành cải tiến quy trình." },
        { en: "Relax the agreed quality standards near release dates so the team can protect delivery commitments.", vi: "Nới lỏng các tiêu chuẩn chất lượng đã thống nhất khi gần ngày phát hành để bảo vệ cam kết giao hàng." }
      ],
      a: [1, 3],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Chất lượng được xây dựng ngay trong quá trình làm việc (review chéo, làm việc theo cặp) và được cải thiện nhờ phân tích nguyên nhân gốc không đổ lỗi, nhờ đó cả nhóm cùng sở hữu chất lượng. Giao cho riêng QA là đưa chất lượng về kiểm tra cuối, đi ngược tư duy chung trách nhiệm. Xếp hạng công khai theo số lỗi khiến người ta giấu lỗi và sợ báo cáo. Nới tiêu chuẩn khi gần hạn là đánh đổi chất lượng, làm lỗi lọt tăng thêm."
    },
    {
      id: "P138", domain: "business", area: "risk", topic: "Văn hóa nêu rủi ro trong nhóm",
      q: {
        en: "In a retrospective, a project manager learns that team members noticed several technical risks weeks ago but never raised them, fearing blame if the risks did not occur. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Trong buổi retrospective, quản lý dự án biết rằng các thành viên đã nhận ra nhiều rủi ro kỹ thuật từ vài tuần trước nhưng không nêu ra vì sợ bị quy lỗi nếu rủi ro không xảy ra. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Ask only senior members to report risks, so that the register stays short and free of noise.", vi: "Chỉ yêu cầu thành viên cấp cao báo cáo rủi ro, để sổ rủi ro ngắn gọn và ít nhiễu." },
        { en: "Tell the team that any raised risk which does not materialise will be noted in their performance reviews.", vi: "Báo với nhóm rằng rủi ro nào được nêu ra mà không xảy ra sẽ được ghi vào đánh giá hiệu suất của họ." },
        { en: "Make clear that raising a risk is valued and never blamed, and respond constructively when it is raised.", vi: "Nói rõ rằng việc nêu rủi ro được coi trọng và không bị quy lỗi, và phản hồi mang tính xây dựng khi có người nêu." },
        { en: "Take over risk identification personally, and tell the team to focus on development tasks only.", vi: "Tự mình đảm nhận việc nhận diện rủi ro và bảo nhóm chỉ tập trung vào các công việc phát triển." },
        { en: "Add a short risk check as a standing item in regular team meetings so raising risks becomes routine.", vi: "Thêm mục kiểm tra rủi ro ngắn thành nội dung cố định trong các cuộc họp nhóm để việc nêu rủi ro thành thói quen." }
      ],
      a: [2, 4],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Nhận diện rủi ro là việc của cả nhóm, nên cần môi trường an toàn tâm lý, nơi nêu rủi ro được trân trọng và không bị quy lỗi, cùng một thói quen đều đặn như mục kiểm tra rủi ro trong họp nhóm. Chỉ cho thành viên cấp cao báo cáo bỏ sót hiểu biết của những người trực tiếp làm việc. Đưa rủi ro không xảy ra vào đánh giá hiệu suất làm nỗi sợ tăng thêm. Quản lý dự án tự nhận diện hết rủi ro vừa không khả thi vừa loại nhóm ra khỏi quá trình."
    },
    {
      id: "P139", domain: "process", area: "cost", topic: "Ước tính chi phí khi yêu cầu chưa rõ",
      q: {
        en: "At project initiation, a sponsor asks the project manager for a single exact figure for the total cost of a new warehouse system, although requirements are still unclear. Which TWO responses are appropriate? (Choose TWO.)",
        vi: "Ở giai đoạn khởi động, nhà tài trợ yêu cầu quản lý dự án đưa ra một con số chính xác duy nhất cho tổng chi phí hệ thống kho mới, dù yêu cầu vẫn chưa rõ. Hai cách phản hồi nào là phù hợp? (Chọn HAI.)"
      },
      opts: [
        { en: "Give a rough order of magnitude range, stating the assumptions and that its accuracy is limited.", vi: "Đưa ra khoảng ước tính sơ bộ (ROM), nêu rõ các giả định và rằng độ chính xác còn hạn chế." },
        { en: "Commit to one precise figure now, so the sponsor can approve the funding without any further discussion.", vi: "Cam kết một con số chính xác ngay bây giờ để nhà tài trợ duyệt kinh phí mà không cần thảo luận thêm." },
        { en: "Explain that estimates will be refined as requirements become clearer, and agree when updates will occur.", vi: "Giải thích rằng ước tính sẽ được tinh chỉnh khi yêu cầu rõ hơn và thống nhất thời điểm cập nhật." },
        { en: "Decline to give any figure until the detailed scope has been completely defined and approved.", vi: "Từ chối đưa bất kỳ con số nào cho đến khi phạm vi chi tiết được xác định đầy đủ và phê duyệt." },
        { en: "Add a large undisclosed margin to each work package, so that the single figure will certainly be sufficient.", vi: "Cộng một khoản đệm lớn không công khai vào từng gói công việc để con số duy nhất chắc chắn đủ." }
      ],
      a: [0, 2],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Ở giai đoạn đầu, ước tính chỉ có thể là khoảng sơ bộ (ROM) kèm giả định, và độ chính xác tăng dần khi yêu cầu rõ hơn (làm rõ dần, progressive elaboration), nên cần thống nhất lịch cập nhật với nhà tài trợ. Cam kết một con số chính xác khi thông tin còn thiếu là không trung thực và dễ vượt ngân sách. Từ chối cung cấp bất kỳ con số nào khiến nhà tài trợ không có cơ sở ra quyết định đầu tư. Cộng khoản đệm ngầm làm sai lệch ước tính và vi phạm tính minh bạch, vì dự phòng phải được nêu rõ và quản lý."
    },
    {
      id: "P140", domain: "business", area: "procurement", topic: "Đối xử công bằng với nhà thầu",
      q: {
        en: "A prospective seller that the sponsor favours asks to put a question to the project manager privately before the bidders conference for a software contract. Which TWO actions are appropriate? (Choose TWO.)",
        vi: "Một nhà thầu tiềm năng được nhà tài trợ ưa chuộng xin hỏi riêng quản lý dự án một câu hỏi trước hội nghị nhà thầu của hợp đồng phần mềm. Hai hành động nào là phù hợp? (Chọn HAI.)"
      },
      opts: [
        { en: "Answer the question privately now, as a good relationship with the seller will help later negotiations.", vi: "Trả lời riêng ngay bây giờ, vì quan hệ tốt với nhà thầu sẽ giúp ích cho đàm phán sau này." },
        { en: "Ask the seller to submit the question in writing, so that it is handled through the formal Q&A process.", vi: "Đề nghị nhà thầu gửi câu hỏi bằng văn bản để được xử lý qua quy trình hỏi đáp chính thức." },
        { en: "Share the question and the answer with all prospective sellers, for example through a written addendum.", vi: "Chia sẻ câu hỏi và câu trả lời cho tất cả nhà thầu tiềm năng, chẳng hạn qua phụ lục bằng văn bản." },
        { en: "Tell the seller what other bidders have asked, so that its proposal can be better aligned to theirs.", vi: "Cho nhà thầu biết các nhà thầu khác đã hỏi gì để đề xuất của họ phù hợp hơn với các bên kia." },
        { en: "Limit questions to sellers who have worked for the organisation before, to reduce the number of queries.", vi: "Giới hạn việc đặt câu hỏi cho các nhà thầu đã từng làm việc với tổ chức để giảm số lượng thắc mắc." }
      ],
      a: [1, 2],
      exp: "Câu hỏi yêu cầu chọn đủ HAI đáp án đúng. Trong đấu thầu, mọi nhà thầu phải có cơ hội và thông tin như nhau: câu hỏi đi qua kênh hỏi đáp chính thức bằng văn bản, và câu trả lời được chia sẻ cho tất cả, ví dụ bằng phụ lục. Trả lời riêng để vun đắp quan hệ tạo lợi thế không công bằng và xung đột lợi ích. Tiết lộ câu hỏi hay hướng đi của nhà thầu khác làm lộ thông tin cạnh tranh. Chỉ cho nhà thầu từng làm việc với tổ chức đặt câu hỏi là phân biệt đối xử, làm sai lệch cạnh tranh."
    },
    {
      id: "R153", domain: "process", area: "scope", topic: "Đầu vào Thu thập yêu cầu",
      q: {
        en: "A project manager is starting the planning of a predictive project and is about to run the Collect Requirements process. Which THREE of the following are inputs to this process? (Choose THREE.)",
        vi: "Một quản lý dự án bắt đầu lập kế hoạch cho dự án predictive và sắp thực hiện quy trình Thu thập yêu cầu (Collect Requirements). Trong các mục sau, BA mục nào là đầu vào của quy trình này? (Chọn BA.)"
      },
      opts: [
        { en: "Business case describing the business need and the benefits that justify starting the project.", vi: "Business case mô tả nhu cầu kinh doanh và các lợi ích biện minh cho việc khởi động dự án." },
        { en: "Stakeholder register listing the people who hold requirements and how much influence they have.", vi: "Sổ đăng ký bên liên quan liệt kê những người nắm giữ yêu cầu và mức độ ảnh hưởng của họ." },
        { en: "Requirements traceability matrix linking each requirement to its source and to a deliverable.", vi: "Ma trận truy vết yêu cầu liên kết từng yêu cầu với nguồn gốc và với một sản phẩm bàn giao." },
        { en: "Project charter containing high-level requirements and the approval requirements for the project.", vi: "Điều lệ dự án chứa các yêu cầu cấp cao và các yêu cầu phê duyệt của dự án." },
        { en: "Accepted deliverables that the customer has already formally signed off during earlier phases.", vi: "Các sản phẩm bàn giao đã được chấp nhận mà khách hàng đã chính thức ký duyệt ở các giai đoạn trước." },
        { en: "Project scope statement listing the detailed deliverables, exclusions and acceptance criteria.", vi: "Bản tuyên bố phạm vi dự án liệt kê sản phẩm bàn giao chi tiết, loại trừ và tiêu chí chấp nhận." }
      ],
      a: [0, 1, 3],
      exp: "Câu này yêu cầu chọn đủ BA đáp án đúng. Business case, sổ đăng ký bên liên quan và điều lệ dự án đều là đầu vào của Thu thập yêu cầu: business case cho biết nhu cầu và lợi ích, sổ đăng ký cho biết cần thu thập yêu cầu từ ai, điều lệ chứa yêu cầu cấp cao. Ma trận truy vết yêu cầu là đầu ra của chính quy trình này (được tạo ra sau khi thu thập), nên không thể là đầu vào. Sản phẩm bàn giao đã chấp nhận là đầu ra của Xác nhận phạm vi, xảy ra muộn hơn nhiều. Bản tuyên bố phạm vi là đầu ra của quy trình Xác định phạm vi và chính nó được xây dựng từ tài liệu yêu cầu, nên đến sau Thu thập yêu cầu."
    },
    {
      id: "R154", domain: "process", area: "scope", topic: "Tách user story lớn (epic)",
      q: {
        en: "An agile team has an epic, 'Customer can manage a subscription online', that is too large for one iteration. Which TWO ways of splitting it produce thin slices that each deliver working value end to end? (Choose TWO.)",
        vi: "Một nhóm agile có epic 'Khách hàng quản lý gói đăng ký trực tuyến' quá lớn cho một iteration. Hai cách tách nào tạo ra các lát mỏng, mỗi lát đều mang lại giá trị chạy được từ đầu đến cuối? (Chọn HAI.)"
      },
      opts: [
        { en: "Split by technical layer: one story for the database tables, one for the service logic, one for the screens.", vi: "Tách theo tầng kỹ thuật: một story cho bảng cơ sở dữ liệu, một cho logic dịch vụ, một cho màn hình." },
        { en: "Split by role: one story for the designer's work, one for the developer's work and one for the tester's work.", vi: "Tách theo vai trò: một story cho việc của nhà thiết kế, một cho việc của lập trình viên và một cho việc của người kiểm thử." },
        { en: "Split by workflow step: start a subscription first, then pause it, then cancel it, each usable end to end.", vi: "Tách theo bước quy trình: trước hết bắt đầu gói đăng ký, rồi tạm dừng, rồi hủy, mỗi bước dùng được từ đầu đến cuối." },
        { en: "Split by business rule variation: monthly plans first, then annual plans with a discount, each working end to end.", vi: "Tách theo biến thể quy tắc nghiệp vụ: gói theo tháng trước, rồi gói theo năm có chiết khấu, mỗi lát chạy được từ đầu đến cuối." },
        { en: "Split by phase: a design story first, then a build story, then a testing story delivered at the very end.", vi: "Tách theo giai đoạn: một story thiết kế trước, rồi một story xây dựng, rồi một story kiểm thử giao ở tận cuối." }
      ],
      a: [2, 3],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Tách theo bước quy trình và tách theo biến thể quy tắc nghiệp vụ đều là cách tách theo lát dọc (vertical slice): mỗi story đi qua đủ giao diện, logic và dữ liệu nên có thể demo và nhận phản hồi ngay. Tách theo tầng kỹ thuật là lát ngang, không story nào dùng được cho đến khi ghép đủ các tầng. Tách theo vai trò chỉ chia việc cho người, không chia giá trị cho khách hàng. Tách theo giai đoạn biến story thành các bước waterfall thu nhỏ, giá trị chỉ xuất hiện ở cuối."
    },
    {
      id: "R155", domain: "process", area: "schedule", topic: "Lập kế hoạch cuốn chiếu",
      q: {
        en: "A predictive infrastructure project will run 14 months, but vendor designs for the later stages are not final, so activities cannot be defined beyond the next quarter. Which TWO actions apply rolling wave planning here? (Choose TWO.)",
        vi: "Một dự án hạ tầng predictive kéo dài 14 tháng, nhưng thiết kế của nhà cung cấp cho các giai đoạn sau chưa chốt nên chưa thể xác định hoạt động quá quý tới. Hai hành động nào áp dụng lập kế hoạch cuốn chiếu (rolling wave planning) trong tình huống này? (Chọn HAI.)"
      },
      opts: [
        { en: "Detail the activities for the next quarter now and keep later work at the work package or planning package level.", vi: "Chi tiết hóa hoạt động của quý tới ngay bây giờ và giữ công việc sau đó ở mức gói công việc hoặc gói kế hoạch." },
        { en: "Return to each planning package as it approaches and decompose it into activities once more design information exists.", vi: "Quay lại từng gói kế hoạch khi đến gần thời điểm thực hiện và phân rã thành hoạt động khi đã có thêm thông tin thiết kế." },
        { en: "Defer all scheduling until every vendor design is complete so that the baseline never has to be revised later.", vi: "Hoãn toàn bộ việc lập tiến độ cho đến khi mọi thiết kế của nhà cung cấp hoàn tất để đường cơ sở không phải điều chỉnh về sau." },
        { en: "Define every activity for all 14 months now, using placeholder durations, and freeze them to protect the baseline.", vi: "Xác định mọi hoạt động cho cả 14 tháng ngay bây giờ bằng thời lượng tạm và đóng băng để bảo vệ đường cơ sở." },
        { en: "Pass the planning of distant work to the vendor so the project manager is no longer accountable for that part.", vi: "Giao việc lập kế hoạch cho phần công việc xa cho nhà cung cấp để quản lý dự án không còn chịu trách nhiệm phần đó." }
      ],
      a: [0, 1],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Lập kế hoạch cuốn chiếu là một dạng chi tiết hóa dần (progressive elaboration): công việc gần được lập chi tiết, công việc xa giữ ở mức tổng quát, rồi quay lại phân rã khi thông tin đã đủ. Hoãn toàn bộ tiến độ cho đến khi hết bất định là bỏ qua việc lập kế hoạch và làm mất khả năng điều phối trong thời gian chờ. Xác định hết hoạt động bằng thời lượng tạm rồi đóng băng trái với tinh thần của kỹ thuật này vì giả định chưa vững bị khóa cứng. Giao kế hoạch cho nhà cung cấp là đẩy trách nhiệm; quản lý dự án vẫn chịu trách nhiệm về tiến độ tích hợp."
    },
    {
      id: "R156", domain: "process", area: "schedule", topic: "Chuỗi găng (critical chain)",
      q: {
        en: "A predictive software project keeps missing dates even though each task owner pads their own estimate. The project manager considers the critical chain method. Which TWO statements describe how the method works? (Choose TWO.)",
        vi: "Một dự án phần mềm predictive liên tục trễ hạn dù mỗi người phụ trách đều tự cộng thêm dự phòng vào ước tính của mình. Quản lý dự án cân nhắc phương pháp chuỗi găng (critical chain). Hai phát biểu nào mô tả đúng cách phương pháp này vận hành? (Chọn HAI.)"
      },
      opts: [
        { en: "Safety margin is taken out of individual activity estimates and pooled into buffers placed at key points in the schedule.", vi: "Phần dự phòng được rút khỏi ước tính của từng hoạt động và gom vào các vùng đệm đặt tại những điểm then chốt trong tiến độ." },
        { en: "Each task owner keeps a private contingency on every activity so that individual finish dates stay protected.", vi: "Mỗi người phụ trách giữ một khoản dự phòng riêng trên mọi hoạt động để bảo vệ ngày hoàn thành của cá nhân." },
        { en: "Resource availability is considered only after the critical path is fixed, and it never alters the path.", vi: "Khả năng sẵn có của nguồn lực chỉ được xét sau khi đường găng đã cố định và không bao giờ làm thay đổi đường này." },
        { en: "Buffers are added after baselining to absorb scope changes that stakeholders request during execution.", vi: "Các vùng đệm được thêm sau khi chốt đường cơ sở để hấp thụ thay đổi phạm vi mà bên liên quan yêu cầu trong lúc thực hiện." },
        { en: "Resource limits are built into the network so the longest path accounts for who is available and when.", vi: "Giới hạn nguồn lực được đưa vào mạng tiến độ để đường dài nhất tính đến việc ai sẵn sàng và vào lúc nào." }
      ],
      a: [0, 4],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Chuỗi găng gom phần an toàn của từng hoạt động thành các vùng đệm (buffer) đặt ở cuối chuỗi hoặc nơi các nhánh phụ nhập vào, và đưa ràng buộc nguồn lực vào mạng nên chuỗi găng là đường dài nhất có xét nguồn lực. Giữ dự phòng riêng cho từng hoạt động chính là hành vi mà phương pháp này muốn loại bỏ. Xét nguồn lực sau khi đường găng đã cố định là cách làm của CPM thông thường, không phải của chuỗi găng. Vùng đệm bảo vệ trước biến thiên về thời lượng được lập ngay từ khi lập kế hoạch, không phải để hấp thụ thay đổi phạm vi; thay đổi phạm vi phải qua kiểm soát thay đổi."
    },
    {
      id: "R157", domain: "process", area: "cost", topic: "Xác định ngân sách",
      q: {
        en: "A project manager has approved activity cost estimates and now builds the cost baseline for a predictive project. The sponsor can fund only a fixed amount each quarter. Which TWO activities belong to the Determine Budget process? (Choose TWO.)",
        vi: "Một quản lý dự án đã có ước tính chi phí hoạt động được duyệt và đang xây dựng đường cơ sở chi phí cho dự án predictive. Nhà tài trợ chỉ có thể cấp một khoản cố định mỗi quý. Hai hoạt động nào thuộc quy trình Xác định ngân sách (Determine Budget)? (Chọn HAI.)"
      },
      opts: [
        { en: "Estimate each activity cost using analogous estimating based on a similar project completed last year.", vi: "Ước tính chi phí từng hoạt động bằng phương pháp tương tự dựa trên một dự án giống đã hoàn thành năm ngoái." },
        { en: "Aggregate activity cost estimates into work packages, then roll them up into control accounts and the project total.", vi: "Cộng gộp ước tính chi phí hoạt động thành gói công việc, rồi cộng dồn lên tài khoản kiểm soát và tổng của dự án." },
        { en: "Calculate CPI and a new estimate at completion from the actual costs recorded in the current reporting period.", vi: "Tính CPI và ước tính mới khi hoàn thành từ chi phí thực tế ghi nhận trong kỳ báo cáo hiện tại." },
        { en: "Collect vendor quotations to replace assumptions in the activity cost estimates before the baseline is built.", vi: "Thu thập báo giá của nhà cung cấp để thay các giả định trong ước tính chi phí hoạt động trước khi xây dựng đường cơ sở." },
        { en: "Reconcile planned spending with the sponsor's quarterly funding limits and adjust the schedule if needed.", vi: "Đối chiếu chi tiêu theo kế hoạch với hạn mức cấp vốn theo quý của nhà tài trợ và điều chỉnh tiến độ nếu cần." }
      ],
      a: [1, 4],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Cộng gộp chi phí (cost aggregation) và đối chiếu hạn mức cấp vốn (funding limit reconciliation, có thể phải dời công việc) là hai kỹ thuật điển hình của Xác định ngân sách để tạo đường cơ sở chi phí. Ước tính tương tự và thu thập báo giá nhà cung cấp thuộc quy trình Ước tính chi phí, xảy ra trước khi lập ngân sách. Tính CPI và EAC từ chi phí thực tế là việc của Kiểm soát chi phí (Control Costs) trong giai đoạn theo dõi, sau khi đã có đường cơ sở."
    },
    {
      id: "R158", domain: "process", area: "cost", topic: "Ngân sách agile theo đợt",
      q: {
        en: "A product company funds a long-running agile product built by a stable, dedicated team. Finance asks how cost should be planned and controlled. Which TWO approaches fit this context? (Choose TWO.)",
        vi: "Một công ty sản phẩm tài trợ cho một sản phẩm agile dài hạn do nhóm ổn định, chuyên trách thực hiện. Phòng tài chính hỏi nên lập kế hoạch và kiểm soát chi phí thế nào. Hai cách tiếp cận nào phù hợp với bối cảnh này? (Chọn HAI.)"
      },
      opts: [
        { en: "Fix a detailed cost for every backlog item at the start and treat any later reprioritisation as a cost variance to correct.", vi: "Cố định chi phí chi tiết cho từng hạng mục backlog ngay từ đầu và coi mọi lần sắp xếp lại ưu tiên sau này là chênh lệch chi phí cần khắc phục." },
        { en: "Release the entire product budget up front and review spending only when the product is finally retired from service.", vi: "Giải ngân toàn bộ ngân sách sản phẩm ngay từ đầu và chỉ xem xét chi tiêu khi sản phẩm cuối cùng được ngừng sử dụng." },
        { en: "Add contractors at the end of any sprint where velocity dips, so that the cost per story point stays constant every time.", vi: "Thêm nhà thầu vào cuối bất kỳ sprint nào có velocity giảm để chi phí trên mỗi story point luôn không đổi." },
        { en: "Forecast spend by multiplying the stable team's cost per iteration by the iterations expected for the remaining scope.", vi: "Dự báo chi tiêu bằng cách nhân chi phí mỗi iteration của nhóm ổn định với số iteration dự kiến cho phạm vi còn lại." },
        { en: "Release funding in increments tied to releases and review continued investment against the value already delivered.", vi: "Giải ngân theo từng đợt gắn với các bản phát hành và xem xét việc tiếp tục đầu tư dựa trên giá trị đã giao." }
      ],
      a: [3, 4],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Với nhóm ổn định, chi phí mỗi iteration gần như cố định nên dự báo bằng chi phí mỗi iteration nhân số iteration còn lại là hợp lý; tài trợ theo đợt gắn với bản phát hành cho phép cân nhắc lại đầu tư dựa trên giá trị đã tạo ra. Cố định chi phí từng hạng mục backlog và coi việc đổi ưu tiên là chênh lệch đi ngược tinh thần thích ứng của agile. Giải ngân hết từ đầu và chỉ rà soát khi kết thúc làm mất cơ hội kiểm soát và điều chỉnh. Thêm nhà thầu mỗi khi velocity giảm làm mất tính ổn định của nhóm và thường làm chậm thêm chứ không giữ được chi phí trên mỗi story point."
    },
    {
      id: "R159", domain: "process", area: "quality", topic: "Xây dựng chất lượng trong agile",
      q: {
        en: "An agile team keeps finding defects late in each iteration and wants to build quality in rather than inspect it afterwards. Which THREE practices should the project manager encourage? (Choose THREE.)",
        vi: "Một nhóm agile liên tục phát hiện lỗi muộn trong mỗi iteration và muốn xây dựng chất lượng ngay từ đầu thay vì kiểm tra sau. Quản lý dự án nên khuyến khích BA thực hành nào? (Chọn BA.)"
      },
      opts: [
        { en: "Test-driven development, where automated tests are written before the code they are meant to verify.", vi: "Phát triển hướng kiểm thử (TDD), trong đó các kiểm thử tự động được viết trước đoạn mã mà chúng dùng để xác minh." },
        { en: "A dedicated end-of-release test phase in which a separate group finds and logs all defects.", vi: "Một giai đoạn kiểm thử riêng vào cuối bản phát hành, trong đó một nhóm tách biệt tìm và ghi nhận mọi lỗi." },
        { en: "Marking stories done once coding finishes and leaving regression testing for a hardening sprint at the end.", vi: "Đánh dấu story là xong khi viết mã xong và để kiểm thử hồi quy cho một sprint củng cố ở cuối." },
        { en: "Continuous integration with automated builds, so that every commit is verified within minutes of being made.", vi: "Tích hợp liên tục với bản dựng tự động, để mỗi lần commit được xác minh trong vài phút sau khi thực hiện." },
        { en: "Giving testers sole ownership of quality so that developers can concentrate on writing code faster.", vi: "Giao toàn quyền sở hữu chất lượng cho người kiểm thử để lập trình viên tập trung viết mã nhanh hơn." },
        { en: "Pair programming and peer code review, so defects are caught while the code is still being written.", vi: "Lập trình cặp và đánh giá mã ngang hàng, để lỗi được bắt ngay khi mã còn đang được viết." }
      ],
      a: [0, 3, 5],
      exp: "Câu này yêu cầu chọn đủ BA đáp án đúng. TDD, tích hợp liên tục và lập trình cặp kèm đánh giá mã đều là thực hành kỹ thuật đưa chất lượng vào ngay trong lúc làm, giúp phát hiện lỗi sớm và rẻ. Giai đoạn kiểm thử riêng ở cuối bản phát hành vẫn là kiểu kiểm tra sau, lỗi bị phát hiện muộn. Đánh dấu xong khi mới viết mã và để hồi quy cho sprint củng cố trái với Definition of Done và tạo nợ chất lượng. Giao chất lượng riêng cho người kiểm thử đi ngược nguyên tắc cả nhóm cùng chịu trách nhiệm về chất lượng trong agile."
    },
    {
      id: "R160", domain: "process", area: "quality", topic: "Đầu ra Kiểm soát chất lượng",
      q: {
        en: "After the team finishes testing a batch of deliverables, the project manager records the results and prepares next steps. Which TWO are outputs of the Control Quality process? (Choose TWO.)",
        vi: "Sau khi nhóm kiểm thử xong một lô sản phẩm bàn giao, quản lý dự án ghi nhận kết quả và chuẩn bị các bước tiếp theo. Hai mục nào là đầu ra của quy trình Kiểm soát chất lượng (Control Quality)? (Chọn HAI.)"
      },
      opts: [
        { en: "Verified deliverables that meet the quality criteria and are ready for formal customer acceptance.", vi: "Sản phẩm bàn giao đã được xác minh, đạt tiêu chí chất lượng và sẵn sàng để khách hàng chính thức chấp nhận." },
        { en: "Accepted deliverables that the customer has formally signed off after reviewing the verified results.", vi: "Sản phẩm bàn giao đã được chấp nhận, do khách hàng chính thức ký duyệt sau khi xem xét kết quả đã xác minh." },
        { en: "Quality reports summarising audit findings and recommendations for process improvement across the project.", vi: "Báo cáo chất lượng tóm tắt kết quả đánh giá và khuyến nghị cải tiến quy trình trong toàn dự án." },
        { en: "Quality control measurements documenting the results of the control activities in a format for analysis.", vi: "Số đo kiểm soát chất lượng ghi lại kết quả các hoạt động kiểm soát theo định dạng phục vụ phân tích." },
        { en: "Approved change requests authorising the defect repairs, issued after the change control board has decided.", vi: "Yêu cầu thay đổi đã được phê duyệt cho phép sửa lỗi, ban hành sau khi ban kiểm soát thay đổi quyết định." }
      ],
      a: [0, 3],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Sản phẩm bàn giao đã xác minh (verified deliverables) và số đo kiểm soát chất lượng (quality control measurements) đều được tạo ra trực tiếp từ Kiểm soát chất lượng. Sản phẩm bàn giao đã chấp nhận là đầu ra của Xác nhận phạm vi, bước khách hàng ký duyệt diễn ra sau khi đã xác minh. Báo cáo chất lượng là đầu ra của Quản lý chất lượng (Manage Quality), dựa trên các đánh giá quy trình. Yêu cầu thay đổi đã phê duyệt là đầu ra của Thực hiện kiểm soát thay đổi tích hợp và là đầu vào của Kiểm soát chất lượng, không phải đầu ra."
    },
    {
      id: "B27", domain: "business", area: "integration", topic: "Thay đổi chiến lược giữa dự án",
      q: {
        en: "Midway through a predictive ERP rollout, senior leadership announces a shift in company strategy that may reduce the importance of the project's main benefit. Which THREE actions are appropriate for the project manager? (Choose THREE.)",
        vi: "Giữa chừng triển khai ERP theo phương pháp predictive, ban lãnh đạo thông báo chuyển hướng chiến lược công ty, có thể làm giảm tầm quan trọng của lợi ích chính của dự án. Quản lý dự án nên thực hiện BA hành động nào? (Chọn BA.)"
      },
      opts: [
        { en: "Continue executing the approved plan unchanged until closure, since the charter was signed under the earlier strategy.", vi: "Tiếp tục thực hiện kế hoạch đã duyệt không đổi đến khi đóng dự án vì điều lệ được ký theo chiến lược trước đó." },
        { en: "Work with the sponsor to re-check whether the business case and expected benefits still support the new direction.", vi: "Cùng nhà tài trợ rà soát lại xem business case và lợi ích kỳ vọng còn phù hợp với định hướng mới hay không." },
        { en: "Pause the project on your own authority and release the team to other work until leadership clarifies its priorities.", vi: "Tự quyết định tạm dừng dự án và cho nhóm sang việc khác cho đến khi lãnh đạo làm rõ các ưu tiên." },
        { en: "Redirect the unspent budget toward the new strategic priority and inform the sponsor once the move is complete.", vi: "Chuyển phần ngân sách chưa chi sang ưu tiên chiến lược mới và báo nhà tài trợ sau khi đã làm xong." },
        { en: "Analyse how the shift affects scope, schedule, cost and benefits, and take any proposed change to integrated change control.", vi: "Phân tích tác động của sự chuyển hướng lên phạm vi, tiến độ, chi phí và lợi ích, và đưa mọi đề xuất thay đổi vào kiểm soát thay đổi tích hợp." },
        { en: "Update the plans only after an approved decision and tell stakeholders what the strategic shift means for the project.", vi: "Chỉ cập nhật kế hoạch sau khi có quyết định được phê duyệt và thông báo cho các bên liên quan ý nghĩa của sự chuyển hướng với dự án." }
      ],
      a: [1, 4, 5],
      exp: "Câu này yêu cầu chọn đủ BA đáp án đúng. Dự án tồn tại để mang lại lợi ích phù hợp chiến lược, nên quản lý dự án cần cùng nhà tài trợ rà soát lại business case, phân tích tác động và đưa thay đổi qua kiểm soát thay đổi tích hợp, rồi chỉ cập nhật kế hoạch sau khi có quyết định phê duyệt và thông tin cho các bên liên quan. Cứ chạy tiếp như cũ mà không đánh giá có thể tạo ra sản phẩm không còn giá trị. Tự tạm dừng dự án vượt thẩm quyền, chỉ nhà tài trợ hoặc cấp có thẩm quyền mới quyết định. Tự chuyển ngân sách sang ưu tiên mới và báo sau là bỏ qua kiểm soát thay đổi và thẩm quyền phê duyệt."
    },
    {
      id: "B28", domain: "process", area: "procurement", topic: "Hội nghị nhà thầu",
      q: {
        en: "A public-sector organisation is soliciting bids for a project, and fair competition rules apply. The project manager is preparing the bidder conference. Which TWO practices should be followed? (Choose TWO.)",
        vi: "Một tổ chức khu vực công đang mời thầu cho dự án và các quy tắc cạnh tranh công bằng được áp dụng. Quản lý dự án chuẩn bị hội nghị nhà thầu (bidder conference). Hai thực hành nào cần tuân thủ? (Chọn HAI.)"
      },
      opts: [
        { en: "Answer a bidder's pricing question in a private call so the other bidders do not learn about the clarification.", vi: "Trả lời câu hỏi về giá của một nhà thầu trong cuộc gọi riêng để các nhà thầu khác không biết về phần làm rõ đó." },
        { en: "Give every prospective seller the same briefing and take questions in the open session so all share one understanding.", vi: "Cung cấp cho mọi nhà thầu tiềm năng cùng một buổi giới thiệu và nhận câu hỏi trong phiên công khai để tất cả có chung một cách hiểu." },
        { en: "Invite only the vendors the team already prefers so that the session stays focused and no preparation time is wasted.", vi: "Chỉ mời những nhà cung cấp mà nhóm đã ưu tiên để buổi họp tập trung và không lãng phí thời gian chuẩn bị." },
        { en: "Issue a written addendum with all questions and answers to every bidder so that no one gains an information advantage.", vi: "Phát hành phụ lục bằng văn bản gồm mọi câu hỏi và trả lời cho tất cả nhà thầu để không ai có lợi thế về thông tin." },
        { en: "Let bidders revise their submitted prices during the session after seeing how the clarified requirements are received.", vi: "Cho phép nhà thầu chỉnh giá đã nộp ngay trong phiên họp sau khi thấy phản ứng với các yêu cầu đã được làm rõ." }
      ],
      a: [1, 3],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Mục đích của hội nghị nhà thầu là để mọi nhà thầu có hiểu biết chung và bình đẳng về yêu cầu, nên cần cùng một buổi giới thiệu cho tất cả và phát hành phụ lục bằng văn bản chứa mọi câu hỏi, trả lời. Trả lời riêng cho một nhà thầu tạo lợi thế thông tin không công bằng và vi phạm nguyên tắc cạnh tranh. Chỉ mời nhà cung cấp ưa thích làm mất tính cạnh tranh và có thể vi phạm quy định mua sắm công. Cho chỉnh giá sau khi quan sát phản ứng làm sai lệch quy trình đấu thầu đã công bố."
    },
    {
      id: "B29", domain: "business", area: "risk", topic: "Rủi ro tỷ giá",
      q: {
        en: "A predictive project signs a contract with an overseas supplier that invoices in a foreign currency, with payments spread over 18 months. The sponsor worries about exchange rate swings. Which TWO responses are appropriate? (Choose TWO.)",
        vi: "Một dự án predictive ký hợp đồng với nhà cung cấp nước ngoài xuất hóa đơn bằng ngoại tệ, thanh toán rải trong 18 tháng. Nhà tài trợ lo ngại biến động tỷ giá. Hai biện pháp nào là phù hợp? (Chọn HAI.)"
      },
      opts: [
        { en: "Log it as an issue now and hand it to the finance department, since exchange rates are outside the project's control.", vi: "Ghi nhận ngay là vấn đề (issue) và giao cho phòng tài chính vì tỷ giá nằm ngoài tầm kiểm soát của dự án." },
        { en: "Wait until rates move enough to cause an overrun, then ask the sponsor for additional budget through a change request.", vi: "Chờ đến khi tỷ giá biến động đủ gây vượt chi phí rồi xin nhà tài trợ thêm ngân sách qua yêu cầu thay đổi." },
        { en: "Ask treasury or procurement about hedging, or about pricing the contract in the project currency, to transfer the exposure.", vi: "Hỏi bộ phận ngân quỹ hoặc mua sắm về phòng ngừa rủi ro tỷ giá hoặc định giá hợp đồng bằng tiền tệ của dự án để chuyển giao phần rủi ro." },
        { en: "Tell the team to absorb any overrun from the budgets of their own activities so the baseline never changes.", vi: "Yêu cầu nhóm tự hấp thụ phần vượt chi từ ngân sách các hoạt động của mình để đường cơ sở không bao giờ thay đổi." },
        { en: "Estimate the potential exposure and include it in the contingency reserve, with a named risk owner to monitor rates.", vi: "Ước tính mức rủi ro có thể xảy ra và đưa vào dự phòng ứng phó rủi ro, với một chủ sở hữu rủi ro được chỉ định để theo dõi tỷ giá." }
      ],
      a: [2, 4],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Biến động tỷ giá là rủi ro (sự kiện bất định trong tương lai), nên cần chủ động ứng phó: chuyển giao qua phòng ngừa tỷ giá hoặc định giá bằng tiền tệ dự án, và định lượng mức phơi nhiễm để đưa vào dự phòng với chủ sở hữu rủi ro rõ ràng. Ghi là issue và giao hết cho tài chính nhầm bản chất vì chưa xảy ra và dự án vẫn chịu tác động nên vẫn cần quản lý. Chờ xảy ra rồi mới xin thêm ngân sách là bị động, không phân tích trước. Bắt nhóm tự hấp thụ chi phí vượt là đẩy rủi ro sang người không có quyền kiểm soát và làm sai lệch việc theo dõi chi phí."
    },
    {
      id: "R161", domain: "business", area: "risk", topic: "Đánh giá mức độ khẩn cấp của rủi ro",
      q: {
        en: "During qualitative risk analysis, a project manager wants to rank risks by how soon each one needs a response. Which factors are used in a risk urgency assessment? (Choose THREE.)",
        vi: "Trong phân tích rủi ro định tính, quản lý dự án muốn xếp hạng các rủi ro theo mức độ cần ứng phó sớm đến đâu. Những yếu tố nào được dùng trong đánh giá mức độ khẩn cấp của rủi ro (risk urgency assessment)? (Chọn BA.)"
      },
      opts: [
        { en: "The time left before the risk could occur compared with the lead time the response needs", vi: "Thời gian còn lại trước khi rủi ro có thể xảy ra so với thời gian chuẩn bị mà biện pháp ứng phó cần" },
        { en: "Warning signs or symptoms suggesting that the risk event is getting closer", vi: "Các dấu hiệu cảnh báo hoặc triệu chứng cho thấy sự kiện rủi ro đang đến gần" },
        { en: "The job grade of the team member who first recorded the risk in the register", vi: "Cấp bậc công việc của thành viên đã ghi nhận rủi ro đầu tiên vào sổ đăng ký" },
        { en: "The number of stakeholders who have mentioned the risk during recent status meetings", vi: "Số lượng bên liên quan đã nhắc đến rủi ro trong các cuộc họp tình hình gần đây" },
        { en: "The overall risk rating produced by the probability and impact assessment", vi: "Điểm xếp hạng rủi ro tổng thể từ đánh giá xác suất và tác động" },
        { en: "How long ago the risk was first added to the register, since older risks are always urgent", vi: "Rủi ro được thêm vào sổ đăng ký cách đây bao lâu, vì rủi ro càng cũ thì càng luôn khẩn cấp" }
      ],
      a: [0, 1, 4],
      exp: "Câu này yêu cầu chọn đủ BA đáp án đúng. Đánh giá mức độ khẩn cấp (urgency assessment) dựa trên ba yếu tố: thời gian cần để ứng phó so với thời điểm rủi ro có thể xảy ra, các dấu hiệu cảnh báo (triggers/symptoms) và điểm xếp hạng rủi ro từ ma trận xác suất - tác động. Cấp bậc người ghi nhận rủi ro không liên quan đến tính khẩn cấp của chính rủi ro đó. Số bên liên quan nhắc đến rủi ro chỉ phản ánh mức độ chú ý, không phản ánh thời điểm xảy ra. Tuổi của rủi ro trong sổ đăng ký cũng không quyết định độ khẩn cấp: rủi ro cũ có thể đã hết hiệu lực, còn rủi ro mới có thể cần ứng phó ngay."
    },
    {
      id: "R162", domain: "business", area: "risk", topic: "Giảm rủi ro kỹ thuật bằng spike",
      q: {
        en: "An agile team depends on a third-party payment API whose performance under peak load is unknown, and a failure would threaten the release. Which actions should the team take? (Choose TWO.)",
        vi: "Một nhóm agile phụ thuộc vào API thanh toán của bên thứ ba mà hiệu năng khi tải cao điểm chưa rõ, và nếu lỗi thì bản phát hành bị đe dọa. Nhóm nên thực hiện những hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Schedule a time-boxed spike in the next sprint to test the API under realistic load.", vi: "Lên lịch một spike có giới hạn thời gian ở sprint kế tiếp để thử nghiệm API dưới tải thực tế." },
        { en: "Defer all integration testing to a hardening sprint just before release so feature work is not disrupted.", vi: "Dời toàn bộ kiểm thử tích hợp sang sprint hoàn thiện ngay trước phát hành để công việc tính năng không bị gián đoạn." },
        { en: "Add risk-reduction items to the product backlog and order them by risk and value with the product owner.", vi: "Đưa các hạng mục giảm rủi ro vào product backlog và cùng product owner sắp thứ tự theo rủi ro và giá trị." },
        { en: "Add a flat 30 percent buffer to every story estimate and treat the uncertainty as covered.", vi: "Cộng thêm một khoản đệm cố định 30 phần trăm vào mọi ước tính story và coi như sự bất định đã được xử lý." },
        { en: "Drop the integration from the release scope without consulting the product owner.", vi: "Loại tích hợp này khỏi phạm vi phát hành mà không hỏi ý kiến product owner." }
      ],
      a: [0, 2],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Spike có giới hạn thời gian giúp giải quyết sự bất định kỹ thuật sớm bằng dữ kiện thật, và đưa việc giảm rủi ro vào backlog, sắp theo rủi ro và giá trị cùng product owner, giúp rủi ro được xử lý minh bạch ngay trong nhịp làm việc. Dồn kiểm thử tích hợp đến sprint hoàn thiện sát phát hành là phát hiện vấn đề quá muộn, khi chi phí sửa đã cao. Khoản đệm cố định cho mọi story không phân tích gì về nguyên nhân bất định nên không giảm được rủi ro. Tự loại tích hợp khỏi phạm vi là vượt thẩm quyền, vì thứ tự ưu tiên và phạm vi thuộc về product owner."
    },
    {
      id: "R163", domain: "process", area: "procurement", topic: "Hội nghị nhà thầu",
      q: {
        en: "A buying organisation issues a request for proposal for a fixed-price software build and plans a bidder conference. Which practices should the project manager apply? (Choose TWO.)",
        vi: "Một tổ chức mua phát hành yêu cầu đề xuất (RFP) cho việc xây dựng phần mềm giá cố định và dự định tổ chức hội nghị nhà thầu (bidder conference). Quản lý dự án nên áp dụng những thực hành nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Hold separate private sessions with each seller so they can raise commercially sensitive questions.", vi: "Tổ chức các buổi riêng với từng nhà cung cấp để họ nêu các câu hỏi nhạy cảm về thương mại." },
        { en: "Give every prospective seller the same clarification of requirements and terms at the same time.", vi: "Cung cấp cho mọi nhà cung cấp tiềm năng cùng một nội dung làm rõ về yêu cầu và điều khoản, vào cùng một thời điểm." },
        { en: "Issue the recorded answers to questions in writing to all invited sellers as an amendment.", vi: "Phát hành câu trả lời đã ghi nhận bằng văn bản tới tất cả nhà cung cấp được mời dưới dạng bản sửa đổi." },
        { en: "Disclose the internal budget ceiling so that sellers can prepare proposals that fit within it.", vi: "Tiết lộ mức trần ngân sách nội bộ để nhà cung cấp chuẩn bị đề xuất phù hợp với mức đó." },
        { en: "Invite only the sellers the team expects to select so that the session stays short.", vi: "Chỉ mời những nhà cung cấp mà nhóm dự kiến sẽ chọn để buổi họp ngắn gọn." }
      ],
      a: [1, 2],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Mục đích của hội nghị nhà thầu là bảo đảm mọi nhà cung cấp hiểu cùng một cách về yêu cầu và điều khoản, nên thông tin phải đến tất cả cùng lúc và câu trả lời phải được phát hành bằng văn bản cho mọi bên để bảo đảm công bằng. Họp riêng với từng nhà cung cấp làm thông tin không đồng đều và có thể bị xem là thiên vị. Tiết lộ trần ngân sách nội bộ làm suy yếu cạnh tranh giá và vị thế đàm phán. Chỉ mời nhà cung cấp mà nhóm dự kiến chọn đi ngược nguyên tắc cạnh tranh công bằng của quá trình lựa chọn."
    },
    {
      id: "R164", domain: "process", area: "procurement", topic: "Đóng mua sắm",
      q: {
        en: "A fixed-price contract for data-centre cabling is nearing its end, and the seller reports that the work is finished. Which actions belong in closing the procurement? (Choose TWO.)",
        vi: "Hợp đồng giá cố định đi cáp cho trung tâm dữ liệu sắp kết thúc, và nhà cung cấp báo rằng công việc đã hoàn tất. Những hành động nào thuộc về việc đóng mua sắm? (Chọn HAI.)"
      },
      opts: [
        { en: "Release the final payment as soon as the seller says the work is finished and check acceptance later.", vi: "Thanh toán đợt cuối ngay khi nhà cung cấp nói đã xong việc rồi kiểm tra nghiệm thu sau." },
        { en: "Agree the contract closure verbally with the seller to avoid delays caused by paperwork.", vi: "Thỏa thuận đóng hợp đồng bằng lời với nhà cung cấp để tránh chậm trễ do thủ tục giấy tờ." },
        { en: "Confirm that all contracted deliverables were formally accepted and that open items are resolved.", vi: "Xác nhận mọi sản phẩm bàn giao theo hợp đồng đã được nghiệm thu chính thức và các tồn đọng đã được giải quyết." },
        { en: "Give the seller formal written notice that the contract is complete and archive the procurement records.", vi: "Gửi nhà cung cấp thông báo chính thức bằng văn bản rằng hợp đồng đã hoàn tất và lưu trữ hồ sơ mua sắm." },
        { en: "Keep the procurement file with the seller's account manager so the project archive stays small.", vi: "Để hồ sơ mua sắm ở chỗ quản lý khách hàng của nhà cung cấp để kho lưu trữ dự án gọn nhẹ." }
      ],
      a: [2, 3],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Khi đóng mua sắm (Close Procurements), người mua xác minh mọi sản phẩm bàn giao đã được nghiệm thu và các tồn đọng đã xử lý, sau đó thông báo chính thức bằng văn bản cho nhà cung cấp rằng hợp đồng đã hoàn tất và lưu trữ hồ sơ làm tài sản tổ chức. Thanh toán cuối trước khi xác minh nghiệm thu làm mất đòn bẩy xử lý các tồn đọng. Thỏa thuận đóng bằng lời không có giá trị chứng cứ và dễ gây tranh chấp. Để hồ sơ ở phía nhà cung cấp làm mất quyền kiểm soát hồ sơ mà tổ chức cần giữ cho kiểm toán và bài học kinh nghiệm."
    },
    {
      id: "R165", domain: "process", area: "integration", topic: "Đầu ra của Chỉ đạo và quản lý công việc dự án",
      q: {
        en: "A project manager is documenting the flow of information through the Direct and Manage Project Work process in a predictive project. Which items are outputs of this process? (Choose THREE.)",
        vi: "Một quản lý dự án đang ghi lại dòng thông tin qua quy trình Chỉ đạo và quản lý công việc dự án (Direct and Manage Project Work) trong dự án dự đoán. Những mục nào là đầu ra của quy trình này? (Chọn BA.)"
      },
      opts: [
        { en: "Deliverables produced by the project work, which later go through quality control and validation", vi: "Các sản phẩm bàn giao do công việc dự án tạo ra, sau đó sẽ qua kiểm soát chất lượng và xác nhận" },
        { en: "Work performance reports comparing actual progress with the baselines, prepared for stakeholders", vi: "Báo cáo hiệu suất công việc so sánh tiến độ thực tế với đường cơ sở, soạn cho các bên liên quan" },
        { en: "Approved change requests that are already authorised and ready to be implemented by the team", vi: "Các yêu cầu thay đổi đã được phê duyệt, đã được cho phép và sẵn sàng để nhóm thực hiện" },
        { en: "Accepted deliverables that the customer has formally signed off during scope validation", vi: "Các sản phẩm bàn giao được chấp nhận mà khách hàng đã ký duyệt chính thức khi xác nhận phạm vi" },
        { en: "Work performance data such as completed activities, actual start dates and costs incurred", vi: "Dữ liệu hiệu suất công việc như hoạt động đã hoàn thành, ngày bắt đầu thực tế và chi phí phát sinh" },
        { en: "Change requests for corrective or preventive actions and defect repairs identified in the work", vi: "Các yêu cầu thay đổi cho hành động khắc phục hoặc phòng ngừa và sửa lỗi phát hiện trong quá trình làm việc" }
      ],
      a: [0, 4, 5],
      exp: "Câu này yêu cầu chọn đủ BA đáp án đúng. Đầu ra của Direct and Manage Project Work gồm sản phẩm bàn giao (deliverables), dữ liệu hiệu suất công việc (work performance data) và yêu cầu thay đổi (change requests), cùng sổ vấn đề và các cập nhật kế hoạch, tài liệu. Báo cáo hiệu suất công việc được lập ở quy trình Giám sát và kiểm soát công việc dự án bằng cách phân tích dữ liệu, nên không phải đầu ra ở đây. Yêu cầu thay đổi đã được phê duyệt là đầu vào của quy trình này, đến từ kiểm soát thay đổi tích hợp. Sản phẩm bàn giao được chấp nhận là đầu ra của Xác nhận phạm vi, xảy ra sau kiểm soát chất lượng."
    },
    {
      id: "R166", domain: "people", area: "communications", topic: "Bảng thông tin trực quan (information radiator)",
      q: {
        en: "A distributed agile team wants to share progress transparently with stakeholders in several offices, using a physical or digital board. Which are characteristics of an effective information radiator? (Choose TWO.)",
        vi: "Một nhóm agile phân tán muốn chia sẻ tiến độ minh bạch với các bên liên quan ở nhiều văn phòng, bằng bảng vật lý hoặc bảng số. Những đặc điểm nào là của một bảng thông tin trực quan (information radiator) hiệu quả? (Chọn HAI.)"
      },
      opts: [
        { en: "It is placed where the team and stakeholders can see it without having to ask for it.", vi: "Nó được đặt ở nơi nhóm và các bên liên quan nhìn thấy được mà không cần phải hỏi xin." },
        { en: "It is kept up to date by the team so that it reflects the real state of the work.", vi: "Nó được nhóm cập nhật liên tục để phản ánh đúng tình trạng thực tế của công việc." },
        { en: "It is compiled each month by the project manager and sent only to the sponsor.", vi: "Nó được quản lý dự án tổng hợp mỗi tháng và chỉ gửi cho nhà tài trợ." },
        { en: "It contains dense technical detail that only the specialists who built the work can interpret.", vi: "Nó chứa chi tiết kỹ thuật dày đặc mà chỉ các chuyên gia đã làm ra sản phẩm mới đọc hiểu được." },
        { en: "It is stored in a restricted repository that requires an access request for every viewer.", vi: "Nó được lưu trong kho hạn chế, mỗi người xem phải gửi yêu cầu cấp quyền." }
      ],
      a: [0, 1],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Bảng thông tin trực quan hiệu quả phải dễ thấy, không cần chủ động hỏi xin (giao tiếp kiểu đẩy ra môi trường chung), và được cập nhật thường xuyên để luôn phản ánh sự thật. Bản tổng hợp hằng tháng chỉ gửi nhà tài trợ trái với tính minh bạch và quá chậm để hữu ích cho nhóm. Chi tiết kỹ thuật dày đặc làm người ngoài chuyên môn không hiểu, mất mục đích truyền thông. Kho hạn chế phải xin quyền biến thông tin thành kiểu kéo có rào cản, nên không còn là bảng tự lan tỏa thông tin."
    },
    {
      id: "R167", domain: "people", area: "stakeholder", topic: "Gắn kết bên liên quan liên tục trong agile",
      q: {
        en: "Business stakeholders on an agile project complain that they only see the product when it is nearly finished. Which practices would best keep them engaged continuously? (Choose TWO.)",
        vi: "Các bên liên quan phía kinh doanh trong dự án agile phàn nàn rằng họ chỉ thấy sản phẩm khi nó gần xong. Những thực hành nào giúp giữ họ gắn kết liên tục tốt nhất? (Chọn HAI.)"
      },
      opts: [
        { en: "Invite them to sprint reviews so they can inspect working increments and give feedback early.", vi: "Mời họ dự sprint review để xem xét các phần sản phẩm chạy được và góp ý sớm." },
        { en: "Collect all their requirements in one signed document in the first sprint and contact them again at release.", vi: "Thu thập mọi yêu cầu của họ trong một tài liệu có ký ở sprint đầu và chỉ liên hệ lại khi phát hành." },
        { en: "Route all their comments through the sponsor so the team is not interrupted during sprints.", vi: "Chuyển mọi ý kiến của họ qua nhà tài trợ để nhóm không bị gián đoạn trong sprint." },
        { en: "Share a progress summary only when a milestone is formally reached, to avoid distracting them.", vi: "Chỉ chia sẻ bản tóm tắt tiến độ khi chính thức đạt một cột mốc, để tránh làm họ phân tâm." },
        { en: "Agree a regular cadence for backlog refinement sessions where they help clarify and prioritise stories.", vi: "Thống nhất nhịp họp tinh chỉnh backlog định kỳ, nơi họ giúp làm rõ và ưu tiên các story." }
      ],
      a: [0, 4],
      exp: "Câu này yêu cầu chọn đủ HAI đáp án đúng. Sprint review cho bên liên quan thấy sản phẩm chạy được và phản hồi sớm, còn các buổi tinh chỉnh backlog định kỳ giúp họ tham gia làm rõ và ưu tiên yêu cầu, nên sự gắn kết diễn ra liên tục theo nhịp sprint. Thu thập yêu cầu một lần rồi chỉ liên hệ lại khi phát hành là cách làm kiểu dự đoán, đúng vấn đề họ đang phàn nàn. Chuyển mọi ý kiến qua nhà tài trợ tạo thêm tầng trung gian và làm chậm phản hồi. Chỉ báo cáo khi đạt cột mốc cũng khiến họ thiếu thông tin thường xuyên."
    },
  // ===================== BUSINESS ENVIRONMENT MỞ RỘNG (04/12/2026): tỷ lệ đề mới 26% =====================
    {
      id: "B30", domain: "process", area: "integration", topic: "Chỉ số dẫn dắt và chỉ số trễ của lợi ích",
      q: {
        en: "An agile product team is releasing a self-service portal whose business case promises a 20% reduction in call-centre costs within twelve months. The sponsor wants early evidence that the benefit is on track. What should the project manager do FIRST?",
        vi: "Một nhóm sản phẩm agile sắp phát hành cổng tự phục vụ, business case hứa giảm 20% chi phí tổng đài trong vòng mười hai tháng. Nhà tài trợ muốn có bằng chứng sớm rằng lợi ích đang đi đúng hướng. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Agree with the benefit owner on leading indicators, such as portal adoption and task completion, and review them every release.", vi: "Thống nhất với chủ sở hữu lợi ích các chỉ số dẫn dắt, như mức sử dụng cổng và tỷ lệ hoàn thành tác vụ, và rà soát chúng mỗi bản phát hành." },
        { en: "Wait until twelve months after launch, then compare actual call-centre costs with the baseline, because only the final figure proves the benefit.", vi: "Chờ đến mười hai tháng sau khi ra mắt rồi so sánh chi phí tổng đài thực tế với đường cơ sở, vì chỉ con số cuối cùng mới chứng minh được lợi ích." },
        { en: "Report velocity and features delivered each sprint to the sponsor, since delivery progress shows the benefit is being created.", vi: "Báo cáo velocity và số tính năng giao mỗi sprint cho nhà tài trợ, vì tiến độ giao hàng cho thấy lợi ích đang được tạo ra." },
        { en: "Ask finance to restate the savings from the original business case and present that forecast at each steering committee meeting.", vi: "Đề nghị tài chính nhắc lại khoản tiết kiệm từ business case ban đầu và trình dự báo đó ở mỗi buổi họp ban chỉ đạo." }
      ],
      a: 0,
      exp: "Đáp án đúng: chỉ số dẫn dắt (leading indicator) như mức sử dụng cổng và tỷ lệ hoàn thành tác vụ báo hiệu sớm khả năng đạt mục tiêu chi phí (chỉ số trễ - lagging), nên cần thống nhất với chủ sở hữu lợi ích và rà soát mỗi bản phát hành để điều chỉnh backlog kịp thời. Chờ mười hai tháng thì quá muộn để can thiệp. Velocity và số tính năng chỉ đo đầu ra (output), không chứng minh được lợi ích (outcome). Nhắc lại dự báo từ business case gốc chỉ lặp lại giả định chứ không cung cấp dữ liệu thực tế."
    },
    {
      id: "B31", domain: "business", area: "integration", topic: "Business case mất hiệu lực vì đối thủ",
      q: {
        en: "Midway through a predictive project to build a premium-priced electric scooter, a competitor launches a comparable model at half the price. The approved business case assumed the current price point. What should the project manager do FIRST?",
        vi: "Giữa chừng một dự án theo hướng dự đoán để chế tạo xe tay ga điện giá cao cấp, một đối thủ tung ra mẫu tương đương với giá bằng một nửa. Business case đã duyệt giả định mức giá hiện tại. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Continue as planned, because the approved baseline already reflects the sponsor's decision and the market response is unknown until launch.", vi: "Tiếp tục như kế hoạch, vì đường cơ sở đã duyệt phản ánh quyết định của nhà tài trợ và phản ứng thị trường chỉ biết sau khi ra mắt." },
        { en: "Reassess the business case assumptions with new market data and bring options such as continue, change or stop to the steering committee.", vi: "Đánh giá lại các giả định của business case bằng dữ liệu thị trường mới và đưa các phương án như tiếp tục, thay đổi hoặc dừng lên ban chỉ đạo." },
        { en: "Lower the unit price in the design specification to match the competitor and tell the team to cut features to protect the margin.", vi: "Hạ giá bán trong đặc tả thiết kế cho bằng đối thủ và bảo nhóm cắt bớt tính năng để giữ biên lợi nhuận." },
        { en: "Ask the sponsor to cancel the project immediately, because a cheaper competitor model means the planned benefits can no longer be achieved at all.", vi: "Đề nghị nhà tài trợ hủy dự án ngay, vì mẫu giá rẻ của đối thủ nghĩa là các lợi ích dự kiến không còn đạt được nữa." }
      ],
      a: 1,
      exp: "Đáp án đúng: khi một giả định then chốt của business case thay đổi, quản lý dự án phải phân tích lại bằng dữ liệu rồi đưa các phương án (tiếp tục, điều chỉnh, dừng) lên ban chỉ đạo, vì quyết định đầu tư thuộc thẩm quyền của họ. Tiếp tục như cũ là bỏ qua việc lợi ích có thể không còn hợp lý. Tự đổi giá và cắt tính năng là vượt thẩm quyền và bỏ qua kiểm soát thay đổi. Đòi hủy ngay là leo thang quá sớm, khi chưa phân tích xem dự án có thể điều chỉnh để vẫn tạo giá trị hay không."
    },
    {
      id: "B32", domain: "process", area: "integration", topic: "Lợi ích âm (dis-benefit)",
      q: {
        en: "A logistics firm is automating its warehouse picking. The benefits management plan lists faster order fulfilment and lower labour cost, but shows nothing about the three-month productivity dip that is expected while staff learn the new system. What should the project manager do?",
        vi: "Một công ty logistics đang tự động hóa khâu lấy hàng trong kho. Kế hoạch quản lý lợi ích nêu việc xử lý đơn nhanh hơn và chi phí nhân công thấp hơn, nhưng không đề cập mức giảm năng suất ba tháng được dự kiến khi nhân viên làm quen hệ thống mới. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Leave the dip out of the plan, because showing a negative effect could weaken support for the business case before approval.", vi: "Bỏ mức giảm năng suất ra khỏi kế hoạch, vì nêu tác động tiêu cực có thể làm yếu sự ủng hộ business case trước khi được duyệt." },
        { en: "Record the dip in the risk register only, because the planned effect is temporary and does not belong in the benefits documents.", vi: "Chỉ ghi mức giảm vào sổ rủi ro, vì tác động đã dự kiến này chỉ tạm thời và không thuộc các tài liệu về lợi ích." },
        { en: "Add the dip as a dis-benefit in the benefits plan with an owner and a mitigation, and review the effect with the sponsor.", vi: "Thêm mức giảm như một lợi ích âm (dis-benefit) vào kế hoạch lợi ích, có chủ sở hữu và biện pháp giảm thiểu, rồi rà soát tác động với nhà tài trợ." },
        { en: "Ask operations to absorb the dip within normal working hours so that the benefits timeline can stay exactly as published.", vi: "Yêu cầu bộ phận vận hành tự hấp thụ mức giảm trong giờ làm việc bình thường để mốc thời gian lợi ích giữ nguyên như đã công bố." }
      ],
      a: 2,
      exp: "Đáp án đúng: tác động tiêu cực chắc chắn xảy ra là lợi ích âm (dis-benefit), cần được ghi trong business case và kế hoạch quản lý lợi ích, có chủ sở hữu, biện pháp giảm thiểu và được nhà tài trợ biết rõ. Giấu đi là thiếu minh bạch và không trung thực với người ra quyết định. Sổ rủi ro dành cho sự kiện bất định, còn mức giảm này đã được dự kiến nên không phải rủi ro. Ép vận hành tự hấp thụ chỉ che giấu tác động và làm bản kế hoạch thiếu thực tế."
    },
    {
      id: "B33", domain: "process", area: "integration", topic: "Tỷ suất sinh lời ROI",
      q: {
        en: "A retailer approves a loyalty platform project with a total cost of 400,000 USD. The business case forecasts total benefits of 520,000 USD over the life of the platform. Using ROI = (total benefits - cost) / cost, what is the return on investment?",
        vi: "Một nhà bán lẻ duyệt dự án nền tảng khách hàng thân thiết với tổng chi phí 400.000 USD. Business case dự báo tổng lợi ích 520.000 USD trong vòng đời nền tảng. Dùng công thức ROI = (tổng lợi ích - chi phí) / chi phí, tỷ suất hoàn vốn đầu tư là bao nhiêu?"
      },
      opts: [
        { en: "130%, because total benefits of 520,000 USD are 1.3 times the 400,000 USD invested.", vi: "130%, vì tổng lợi ích 520.000 USD gấp 1,3 lần 400.000 USD đã đầu tư." },
        { en: "23%, because the 120,000 USD gain is divided by the 520,000 USD of total benefits.", vi: "23%, vì khoản lãi 120.000 USD được chia cho 520.000 USD tổng lợi ích." },
        { en: "77%, because the 400,000 USD cost is divided by the 520,000 USD of total benefits.", vi: "77%, vì chi phí 400.000 USD được chia cho 520.000 USD tổng lợi ích." },
        { en: "30%, because the 120,000 USD gain is divided by the 400,000 USD invested.", vi: "30%, vì khoản lãi 120.000 USD được chia cho 400.000 USD đã đầu tư." }
      ],
      a: 3,
      exp: "Đáp án đúng: ROI = (520.000 - 400.000) / 400.000 = 0,30, tức 30%. Con số 130% chỉ là tỷ lệ lợi ích trên chi phí (kiểu BCR) chứ chưa trừ vốn đầu tư. 23% sai vì chia khoản lãi cho tổng lợi ích thay vì cho chi phí. 77% sai vì lấy chi phí chia cho lợi ích, tức đảo ngược tỷ số."
    },
    {
      id: "B34", domain: "process", area: "integration", topic: "Ngừng vận hành hệ thống cũ",
      q: {
        en: "In a hybrid ERP migration, the business case savings of 1.2 million USD a year come mainly from retiring the legacy system and its support contracts. Three months before cutover, business units ask to keep the legacy system running 'just in case' with no end date. What should the project manager do?",
        vi: "Trong một dự án di chuyển ERP theo mô hình lai, khoản tiết kiệm 1,2 triệu USD mỗi năm của business case chủ yếu đến từ việc ngừng hệ thống cũ và các hợp đồng hỗ trợ. Ba tháng trước ngày chuyển đổi, các đơn vị kinh doanh đề nghị giữ hệ thống cũ chạy 'phòng hờ' mà không có ngày kết thúc. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Agree to the request, because running both systems lowers operational risk and the savings can be reviewed after the project closes.", vi: "Chấp thuận đề nghị, vì chạy song song hai hệ thống giảm rủi ro vận hành và khoản tiết kiệm có thể xem xét sau khi dự án đóng." },
        { en: "Refuse the request and schedule the shutdown for cutover day, because the approved plan does not allow any parallel running.", vi: "Từ chối đề nghị và lên lịch tắt hệ thống vào ngày chuyển đổi, vì kế hoạch đã duyệt không cho phép chạy song song." },
        { en: "Agree a time-boxed parallel run and a firm decommissioning date with business units, and show the sponsor the effect on annual savings.", vi: "Thống nhất với các đơn vị kinh doanh thời gian chạy song song có giới hạn và ngày ngừng vận hành cố định, đồng thời cho nhà tài trợ thấy tác động lên khoản tiết kiệm hằng năm." },
        { en: "Remove the legacy retirement from the project scope and let operations decide later, so the project can close on time and on budget.", vi: "Đưa việc ngừng hệ thống cũ ra khỏi phạm vi dự án và để vận hành quyết định sau, để dự án đóng đúng hạn và đúng ngân sách." }
      ],
      a: 2,
      exp: "Đáp án đúng: lợi ích chỉ hiện thực khi hệ thống cũ thực sự ngừng, nên cần chạy song song có giới hạn thời gian cùng ngày ngừng vận hành rõ ràng, được các bên và nhà tài trợ hiểu tác động. Chấp thuận không ngày kết thúc làm mất khoản tiết kiệm mà không ai quyết định. Tắt cứng ngày chuyển đổi bỏ qua nhu cầu giảm rủi ro chính đáng của nghiệp vụ. Bỏ việc ngừng hệ thống khỏi phạm vi chỉ làm dự án trông đạt kết quả nhưng lợi ích không bao giờ thành hiện thực."
    },
    {
      id: "B35", domain: "business", area: "stakeholder", topic: "Đánh giá mức sẵn sàng thay đổi",
      q: {
        en: "A bank plans to replace its branch loan-origination system across 40 branches. Before designing training and communication, the project manager wants to know how prepared each branch is for the change. What is the MOST appropriate action?",
        vi: "Một ngân hàng dự định thay hệ thống khởi tạo khoản vay tại 40 chi nhánh. Trước khi thiết kế đào tạo và truyền thông, quản lý dự án muốn biết mỗi chi nhánh sẵn sàng đến đâu cho thay đổi. Hành động phù hợp nhất là gì?"
      },
      opts: [
        { en: "Run a change readiness assessment with surveys and interviews, then tailor training and communication to each branch's gaps.", vi: "Thực hiện đánh giá mức sẵn sàng thay đổi bằng khảo sát và phỏng vấn, rồi điều chỉnh đào tạo và truyền thông theo khoảng trống của từng chi nhánh." },
        { en: "Give every branch the same training programme, since a uniform approach is easier to schedule and avoids extra analysis effort.", vi: "Dùng cùng một chương trình đào tạo cho mọi chi nhánh, vì cách làm đồng nhất dễ lập lịch và tránh công sức phân tích thêm." },
        { en: "Ask branch managers to confirm in writing that their teams are ready and accept those statements as proof of readiness for go-live.", vi: "Yêu cầu các giám đốc chi nhánh xác nhận bằng văn bản rằng nhóm của họ đã sẵn sàng và coi đó là bằng chứng sẵn sàng để go-live." },
        { en: "Pilot with the most enthusiastic branches and take their positive reactions as evidence that all 40 branches will adopt the system.", vi: "Chạy thí điểm ở các chi nhánh nhiệt tình nhất và coi phản ứng tích cực của họ là bằng chứng cả 40 chi nhánh sẽ chấp nhận hệ thống." }
      ],
      a: 0,
      exp: "Đáp án đúng: đánh giá mức sẵn sàng thay đổi (change readiness assessment) dựa trên khảo sát, phỏng vấn và phân tích tác động cho dữ liệu thực để điều chỉnh đào tạo và truyền thông cho từng nơi. Một chương trình đồng nhất bỏ qua khác biệt giữa các chi nhánh. Xác nhận bằng văn bản của quản lý là ý kiến chủ quan, không đo được mức sẵn sàng thật. Chi nhánh nhiệt tình nhất không đại diện cho toàn bộ nên suy rộng ra 40 chi nhánh là thiên lệch."
    },
    {
      id: "B36", domain: "business", area: "stakeholder", topic: "Tham vấn đại diện người lao động",
      q: {
        en: "A manufacturer plans to introduce automated quality inspection that will change the duties of 60 line inspectors in a country where labour law requires employers to consult employee representatives before changing job roles. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Một nhà sản xuất dự định đưa vào kiểm tra chất lượng tự động làm thay đổi nhiệm vụ của 60 nhân viên kiểm tra trên dây chuyền, ở quốc gia mà luật lao động yêu cầu người sử dụng lao động tham vấn đại diện người lao động trước khi đổi vai trò công việc. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Ask HR and legal counsel to confirm the consultation duties and timing, and add them as constraints to the project schedule.", vi: "Nhờ bộ phận nhân sự và cố vấn pháp lý xác nhận nghĩa vụ và thời điểm tham vấn, rồi đưa chúng vào lịch dự án như các ràng buộc." },
        { en: "Involve employee representatives early, with clear information on how roles will change and what retraining is offered.", vi: "Mời đại diện người lao động tham gia sớm, kèm thông tin rõ về việc vai trò sẽ đổi thế nào và chương trình đào tạo lại được đề xuất." },
        { en: "Finish installing the system first and consult the representatives afterwards, so the discussion can focus on facts and not speculation.", vi: "Lắp đặt xong hệ thống trước rồi mới tham vấn đại diện sau, để cuộc thảo luận tập trung vào sự thật chứ không phải suy đoán." },
        { en: "Announce the role changes in a company-wide message and treat that announcement as meeting the legal consultation requirement.", vi: "Thông báo thay đổi vai trò bằng một thư toàn công ty và coi thông báo đó là đã đáp ứng yêu cầu tham vấn theo luật." },
        { en: "Delegate the consultation to the equipment supplier, because the supplier knows the technology and can explain the changes best.", vi: "Giao việc tham vấn cho nhà cung cấp thiết bị, vì họ hiểu công nghệ và giải thích thay đổi tốt nhất." }
      ],
      a: [0, 1],
      exp: "Đáp án đúng: xác nhận nghĩa vụ tham vấn với nhân sự và pháp lý rồi đưa vào lịch như ràng buộc, đồng thời gắn kết đại diện người lao động sớm với thông tin minh bạch về tác động và đào tạo lại. Phải chọn đủ cả hai. Tham vấn sau khi lắp đặt vi phạm yêu cầu tham vấn trước khi đổi vai trò. Một thông báo chung chỉ là thông tin một chiều, không phải tham vấn. Nghĩa vụ này thuộc về người sử dụng lao động nên không thể giao cho nhà cung cấp thiết bị."
    },
    {
      id: "B37", domain: "business", area: "risk", topic: "Chuỗi cung ứng một nguồn và địa chính trị",
      q: {
        en: "A predictive project to build 200 industrial controllers relies on a single-source microchip made in a region where export restrictions are being debated. A delay of more than six weeks would miss a contractual delivery date. What should the project manager do BEST?",
        vi: "Một dự án theo hướng dự đoán chế tạo 200 bộ điều khiển công nghiệp phụ thuộc vào một loại vi mạch chỉ có một nguồn, sản xuất ở khu vực đang tranh luận về hạn chế xuất khẩu. Trễ quá sáu tuần sẽ lỡ ngày giao hàng theo hợp đồng. Quản lý dự án nên làm gì là TỐT NHẤT?"
      },
      opts: [
        { en: "Place a large advance order with the current supplier and fund the extra cost from contingency reserves, without waiting for any further analysis.", vi: "Đặt trước một đơn hàng lớn với nhà cung cấp hiện tại và lấy chi phí phát sinh từ dự phòng, không chờ phân tích thêm." },
        { en: "Tell the customer that delivery may fail and ask for an extension before any evidence shows the restrictions will be imposed.", vi: "Báo khách hàng rằng việc giao hàng có thể thất bại và xin gia hạn trước khi có bằng chứng rằng hạn chế sẽ được áp dụng." },
        { en: "Wait until the restrictions are formally announced, then raise a change request because the risk will be certain at that point.", vi: "Chờ đến khi hạn chế được công bố chính thức rồi mới lập yêu cầu thay đổi, vì lúc đó rủi ro đã chắc chắn." },
        { en: "Analyse the exposure and log it with triggers, then evaluate alternative suppliers or designs for their cost and schedule effect.", vi: "Phân tích mức độ phơi nhiễm và ghi nhận kèm dấu hiệu kích hoạt, rồi đánh giá các nhà cung cấp hoặc thiết kế thay thế về tác động chi phí và tiến độ." }
      ],
      a: 3,
      exp: "Đáp án đúng: cần chủ động phân tích mức độ phơi nhiễm, ghi vào sổ rủi ro cùng dấu hiệu kích hoạt (trigger) và đánh giá phương án thay thế để sẵn sàng ứng phó. Đặt hàng trước bằng dự phòng khi chưa phân tích là hành động vội và có thể lãng phí quỹ dự phòng. Báo khách hàng xin gia hạn quá sớm khi chưa có bằng chứng sẽ làm tổn hại niềm tin. Chờ đến khi có thông báo chính thức là phản ứng muộn, khi các phương án thay thế có thể mất nhiều tháng mới đủ điều kiện."
    },
    {
      id: "B38", domain: "business", area: "risk", topic: "Dự thảo quy định về AI",
      q: {
        en: "An agile team is building an AI-based credit scoring feature. A national regulator publishes a draft rule, open for consultation, that would require lenders to explain every automated decision to customers within a year. What should the project manager do?",
        vi: "Một nhóm agile đang xây tính năng chấm điểm tín dụng dựa trên AI. Cơ quan quản lý quốc gia công bố dự thảo quy định đang lấy ý kiến, yêu cầu tổ chức cho vay giải thích mọi quyết định tự động cho khách hàng trong vòng một năm. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Ignore the draft until it becomes law, because the team should only work on requirements that are legally binding today.", vi: "Bỏ qua dự thảo cho đến khi thành luật, vì nhóm chỉ nên làm các yêu cầu đang có hiệu lực pháp lý hôm nay." },
        { en: "Log it as a regulatory risk, have legal track the consultation, and help the product owner size explainability work for the backlog.", vi: "Ghi nhận như một rủi ro về quy định, nhờ pháp lý theo dõi quá trình lấy ý kiến và giúp product owner ước lượng công việc giải thích được cho backlog." },
        { en: "Pause all work on the scoring feature until the regulator publishes the final text, to avoid building anything that might later need rework.", vi: "Tạm dừng toàn bộ công việc của tính năng chấm điểm cho đến khi cơ quan quản lý công bố văn bản cuối, để tránh xây thứ có thể phải làm lại." },
        { en: "Move all explainability work into the next sprint and commit the team to meeting the full draft rule before any other work.", vi: "Đưa toàn bộ công việc giải thích được vào sprint kế tiếp và cam kết nhóm đáp ứng đầy đủ dự thảo trước mọi việc khác." }
      ],
      a: 1,
      exp: "Đáp án đúng: dự thảo là rủi ro quy định chưa chắc chắn, nên ghi vào sổ rủi ro, nhờ pháp lý theo dõi và cùng product owner ước lượng để đưa vào backlog theo mức ưu tiên khi hiểu rõ hơn. Bỏ qua cho đến khi thành luật có thể khiến sản phẩm phải làm lại khi hạn một năm đến gần. Dừng toàn bộ công việc là phản ứng thái quá vì phần lớn tính năng vẫn tạo giá trị. Cam kết làm đầy đủ ngay khi nội dung còn có thể thay đổi là hành động sớm, gây lãng phí."
    },
    {
      id: "B39", domain: "business", area: "risk", topic: "Lưu trữ dữ liệu xuyên biên giới",
      q: {
        en: "A hybrid project plans to host a customer-facing application for a Vietnamese insurer on a public cloud region in another country because it is cheaper and faster to provision. The data protection team notes that rules may restrict where residents' personal data can be stored. What should the project manager do FIRST?",
        vi: "Một dự án mô hình lai dự định đặt ứng dụng hướng khách hàng của một công ty bảo hiểm Việt Nam trên vùng đám mây công cộng ở nước khác vì rẻ hơn và cấp phát nhanh hơn. Nhóm bảo vệ dữ liệu lưu ý rằng quy định có thể hạn chế nơi lưu trữ dữ liệu cá nhân của người cư trú. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Proceed with the cheaper region to protect the schedule and move the data later if the regulator raises any objection.", vi: "Tiến hành với vùng rẻ hơn để bảo vệ tiến độ và chuyển dữ liệu sau nếu cơ quan quản lý phản đối." },
        { en: "Log a compliance risk and ask legal and the data protection officer to confirm data residency rules before finalising the hosting decision.", vi: "Ghi nhận rủi ro tuân thủ và nhờ pháp lý cùng cán bộ bảo vệ dữ liệu xác nhận các quy định lưu trú dữ liệu trước khi chốt quyết định lưu trữ." },
        { en: "Switch to an on-premises data centre at once, because local hosting is the only option that can ever satisfy residency rules.", vi: "Chuyển ngay sang trung tâm dữ liệu tại chỗ, vì lưu trữ trong nước là lựa chọn duy nhất có thể đáp ứng quy định lưu trú dữ liệu." },
        { en: "Ask the cloud vendor to confirm in writing that its region is compliant and accept that statement as sufficient assurance for the project.", vi: "Nhờ nhà cung cấp đám mây xác nhận bằng văn bản rằng vùng của họ tuân thủ và chấp nhận lời đó là đủ bảo đảm cho dự án." }
      ],
      a: 1,
      exp: "Đáp án đúng: khi có dấu hiệu rủi ro tuân thủ, cần ghi nhận rồi nhờ pháp lý và cán bộ bảo vệ dữ liệu xác định yêu cầu cụ thể trước khi chốt kiến trúc, vì chuyển dữ liệu sau khi đã vận hành rất tốn kém. Cứ làm rồi sửa khi bị phản đối đặt dự án vào rủi ro vi phạm. Chuyển ngay sang hạ tầng tại chỗ là kết luận vội khi chưa phân tích, có thể có phương án đám mây trong nước hợp lệ. Lời xác nhận của nhà cung cấp không thay thế đánh giá pháp lý của chính tổ chức."
    },
    {
      id: "B40", domain: "business", area: "procurement", topic: "Giấy phép mã nguồn mở",
      q: {
        en: "A developer on an agile team proposes embedding an open-source library in a commercial mobile app the company will sell. She notices that the library uses a copyleft licence that may require publishing the app's own source code. What should the project manager do?",
        vi: "Một lập trình viên trong nhóm agile đề xuất nhúng thư viện mã nguồn mở vào ứng dụng di động thương mại mà công ty sẽ bán. Cô nhận thấy thư viện dùng giấy phép copyleft có thể buộc phải công bố mã nguồn của chính ứng dụng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Allow the library, because open-source software is free to use and licence terms matter only if someone complains later.", vi: "Cho phép dùng thư viện, vì phần mềm mã nguồn mở được dùng miễn phí và điều khoản giấy phép chỉ quan trọng nếu sau này có người khiếu nại." },
        { en: "Have the developer delete the licence file from the package so that the app does not show obligations customers might question.", vi: "Bảo lập trình viên xóa tệp giấy phép khỏi gói để ứng dụng không hiển thị các nghĩa vụ mà khách hàng có thể thắc mắc." },
        { en: "Let the product owner alone accept the licence terms and add the library, because licensing is a product decision and not a legal matter.", vi: "Để một mình product owner chấp nhận điều khoản giấy phép và thêm thư viện, vì giấy phép là quyết định sản phẩm chứ không phải vấn đề pháp lý." },
        { en: "Pause use of the library, ask legal to review the licence duties, then decide whether to accept it, buy a licence or replace it.", vi: "Tạm dừng dùng thư viện, nhờ pháp lý rà soát nghĩa vụ giấy phép, rồi quyết định chấp nhận, mua giấy phép hay thay thế." }
      ],
      a: 3,
      exp: "Đáp án đúng: giấy phép copyleft có hệ quả pháp lý và thương mại nên cần dừng lại, nhờ pháp lý rà soát và quyết định cùng nhóm: chấp nhận điều khoản, mua giấy phép thương mại hoặc dùng thư viện khác. Cho rằng miễn phí thì không cần xét điều khoản là hiểu sai, vi phạm giấy phép gây rủi ro kiện tụng. Xóa tệp giấy phép là che giấu nghĩa vụ, trái đạo đức nghề nghiệp. Để riêng product owner quyết định bỏ qua chuyên môn pháp lý của tổ chức."
    },
    {
      id: "B41", domain: "business", area: "procurement", topic: "Kiểm toán ESG nhà cung cấp",
      q: {
        en: "During a predictive construction project, a sustainability audit finds that a tier-2 supplier of cabling uses subcontracted labour in breach of the labour standards in the supplier code of conduct that the contract references. What should the project manager do FIRST?",
        vi: "Trong một dự án xây dựng theo hướng dự đoán, cuộc kiểm toán bền vững phát hiện nhà cung cấp cấp 2 của cáp điện dùng lao động thuê lại vi phạm tiêu chuẩn lao động trong bộ quy tắc ứng xử nhà cung cấp mà hợp đồng dẫn chiếu. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Report the finding to procurement, compliance and the sponsor, and ask the supplier for a corrective action plan under the contract.", vi: "Báo cáo phát hiện cho bộ phận mua sắm, tuân thủ và nhà tài trợ, đồng thời yêu cầu nhà cung cấp lập kế hoạch hành động khắc phục theo hợp đồng." },
        { en: "Keep the supplier because delivery is on schedule, and record the finding in the lessons learned register for handling at project close.", vi: "Giữ nhà cung cấp vì việc giao hàng đúng tiến độ, và ghi phát hiện vào sổ bài học kinh nghiệm để xử lý khi đóng dự án." },
        { en: "Terminate the supplier contract at once and sign a replacement without procurement involvement, to remove the reputational exposure quickly.", vi: "Chấm dứt ngay hợp đồng với nhà cung cấp và ký với bên thay thế mà không có bộ phận mua sắm tham gia, để nhanh chóng loại bỏ rủi ro danh tiếng." },
        { en: "Raise it informally with the supplier's account manager and rely on a verbal promise to fix the problem before the next audit.", vi: "Trao đổi không chính thức với người phụ trách tài khoản của nhà cung cấp và dựa vào lời hứa miệng sẽ khắc phục trước đợt kiểm toán sau." }
      ],
      a: 0,
      exp: "Đáp án đúng: vi phạm tiêu chuẩn lao động là vấn đề tuân thủ và danh tiếng, cần báo đúng bộ phận có thẩm quyền (mua sắm, tuân thủ, nhà tài trợ) và yêu cầu kế hoạch khắc phục có văn bản theo điều khoản hợp đồng. Giữ nguyên và để đến cuối dự án là bỏ qua vi phạm đang diễn ra. Tự chấm dứt hợp đồng và ký bên mới là vượt thẩm quyền, bỏ qua quy trình mua sắm và điều khoản pháp lý. Lời hứa miệng không tạo cam kết có thể kiểm chứng."
    },
    {
      id: "B42", domain: "business", area: "quality", topic: "Agile trong ngành quản lý chặt",
      q: {
        en: "A medical-device software team using Scrum must comply with a safety standard that requires documented design controls and traceability from requirements to tests for every release. The team wants to drop these records to protect its velocity. What should the project manager do?",
        vi: "Một nhóm phần mềm thiết bị y tế dùng Scrum phải tuân thủ tiêu chuẩn an toàn yêu cầu hồ sơ kiểm soát thiết kế và truy vết từ yêu cầu đến kiểm thử cho mỗi bản phát hành. Nhóm muốn bỏ các hồ sơ này để giữ velocity. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Postpone the records until the last release, then rebuild the documentation in one effort once the product is stable.", vi: "Hoãn việc lập hồ sơ đến bản phát hành cuối, rồi dựng lại toàn bộ tài liệu một lần khi sản phẩm đã ổn định." },
        { en: "Let the quality department approve skipping traceability for low-risk stories so that sprint output is not affected by extra paperwork.", vi: "Để bộ phận chất lượng duyệt bỏ truy vết cho các story rủi ro thấp để sản lượng sprint không bị ảnh hưởng bởi giấy tờ thêm." },
        { en: "Tailor the process so compliance evidence is created in every sprint through the definition of done and automated traceability.", vi: "Điều chỉnh quy trình (tailoring) để bằng chứng tuân thủ được tạo ra trong mỗi sprint thông qua định nghĩa hoàn thành và truy vết tự động." },
        { en: "Move the whole project to a strictly sequential lifecycle, because an agile approach cannot be used in any regulated environment.", vi: "Chuyển toàn bộ dự án sang vòng đời tuần tự nghiêm ngặt, vì cách tiếp cận agile không thể dùng trong bất kỳ môi trường được quản lý nào." }
      ],
      a: 2,
      exp: "Đáp án đúng: tiêu chuẩn là yêu cầu bắt buộc nên phải điều chỉnh quy trình agile để bằng chứng tuân thủ (hồ sơ thiết kế, truy vết) được tạo ra liên tục, ví dụ đưa vào định nghĩa hoàn thành và tự động hóa truy vết. Dồn hồ sơ đến cuối làm mất tính truy vết theo thời gian và dễ sai lệch. Bộ phận chất lượng không có quyền miễn một yêu cầu của tiêu chuẩn. Cho rằng agile không dùng được trong môi trường quản lý là sai, nhiều tổ chức dùng agile có điều chỉnh để tuân thủ."
    },
    {
      id: "B43", domain: "business", area: "quality", topic: "Phát hiện không phù hợp khi đánh giá chứng nhận",
      q: {
        en: "An external auditor issues a minor non-conformity against a project's records approval process during an ISO 9001 surveillance audit. The organisation's certificate must be renewed in six weeks. What should the project manager do?",
        vi: "Một đánh giá viên bên ngoài nêu một điểm không phù hợp nhỏ (minor non-conformity) đối với quy trình phê duyệt hồ sơ của dự án trong đợt đánh giá giám sát ISO 9001. Chứng chỉ của tổ chức phải được gia hạn trong sáu tuần. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Dispute the finding and ask the auditor to withdraw it, because a minor non-conformity cannot affect the certificate renewal.", vi: "Phản bác phát hiện và đề nghị đánh giá viên rút lại, vì điểm không phù hợp nhỏ không thể ảnh hưởng đến việc gia hạn chứng chỉ." },
        { en: "Complete the missing approvals now and date them to match the original review period, so the records look consistent.", vi: "Bổ sung các phê duyệt còn thiếu ngay bây giờ và ghi ngày khớp với kỳ rà soát ban đầu, để hồ sơ trông nhất quán." },
        { en: "Wait for the renewal audit and answer questions then, because only a major non-conformity requires action before certification.", vi: "Chờ đến đợt đánh giá gia hạn rồi mới trả lời, vì chỉ điểm không phù hợp nghiêm trọng mới cần hành động trước khi chứng nhận." },
        { en: "Find the root cause with the quality manager, agree a corrective action plan, apply it and keep evidence before renewal.", vi: "Tìm nguyên nhân gốc cùng quản lý chất lượng, thống nhất kế hoạch hành động khắc phục, thực hiện và lưu bằng chứng trước kỳ gia hạn." }
      ],
      a: 3,
      exp: "Đáp án đúng: xử lý điểm không phù hợp bằng phân tích nguyên nhân gốc, kế hoạch hành động khắc phục được thống nhất với bộ phận chất lượng, thực hiện và lưu bằng chứng trước hạn gia hạn. Phản bác để rút lại khi phát hiện có cơ sở là thiếu trách nhiệm và không giải quyết vấn đề. Bổ sung phê duyệt và ghi lùi ngày là làm giả hồ sơ, vi phạm đạo đức và có thể mất chứng chỉ. Chờ đến lúc gia hạn là quá muộn để chứng minh đã khắc phục, và mọi điểm không phù hợp đều cần được xử lý."
    },
    {
      id: "B44", domain: "process", area: "cost", topic: "Lãi suất tăng và NPV",
      q: {
        en: "A project requires 200,000 USD today and is expected to return 120,000 USD at the end of each of the next two years. The company's discount rate rises from 8% to 15% after an interest-rate increase. Using the new rate, what is the NPV and what should the project manager do?",
        vi: "Một dự án cần 200.000 USD hôm nay và dự kiến thu về 120.000 USD vào cuối mỗi năm trong hai năm tới. Tỷ lệ chiết khấu của công ty tăng từ 8% lên 15% sau khi lãi suất tăng. Dùng tỷ lệ mới, NPV là bao nhiêu và quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "NPV is about +13,992 USD, so the project is still attractive and the sponsor does not need to be consulted.", vi: "NPV khoảng +13.992 USD, nên dự án vẫn hấp dẫn và không cần hỏi ý kiến nhà tài trợ." },
        { en: "NPV is about +40,000 USD, because total returns of 240,000 USD exceed the investment, so the project proceeds unchanged.", vi: "NPV khoảng +40.000 USD, vì tổng thu về 240.000 USD vượt vốn đầu tư, nên dự án tiếp tục không thay đổi." },
        { en: "NPV is about -4,915 USD, so the project falls below the minimum return threshold and should be re-evaluated with the sponsor.", vi: "NPV khoảng -4.915 USD, nên dự án dưới ngưỡng sinh lời tối thiểu và cần được đánh giá lại cùng nhà tài trợ." },
        { en: "NPV is about -95,652 USD, because only the first year of returns counts, so the project should be cancelled at once.", vi: "NPV khoảng -95.652 USD, vì chỉ tính khoản thu năm đầu, nên dự án phải hủy ngay." }
      ],
      a: 2,
      exp: "Đáp án đúng: ở 15%, giá trị hiện tại của hai khoản thu là 120.000/1,15 + 120.000/1,3225 = 104.348 + 90.737 = 195.085, trừ vốn 200.000 ra NPV khoảng -4.915 USD, nghĩa là dự án không còn đạt ngưỡng sinh lời và phải đánh giá lại cùng nhà tài trợ. +13.992 là NPV ở tỷ lệ cũ 8%. +40.000 là tổng thu chưa chiết khấu, bỏ qua giá trị thời gian của tiền. -95.652 sai vì chỉ tính khoản thu năm đầu, và kết luận hủy ngay là quá sớm."
    },
    {
      id: "B45", domain: "business", area: "cost", topic: "Dự án nhận tài trợ có điều kiện",
      q: {
        en: "A project receives a government innovation grant that only covers eligible expenses, must be documented through timesheets and invoices, and is subject to audit for five years. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Một dự án nhận khoản tài trợ đổi mới sáng tạo của chính phủ chỉ chi trả các khoản chi đủ điều kiện, phải được chứng minh bằng bảng chấm công và hóa đơn, và chịu kiểm toán trong năm năm. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Set up cost codes that map to the eligible expense categories in the grant agreement and track spending from day one.", vi: "Thiết lập mã chi phí tương ứng với các loại chi đủ điều kiện trong thỏa thuận tài trợ và theo dõi chi tiêu từ ngày đầu tiên." },
        { en: "Pool the grant money with the general project budget so that spending can be moved freely between eligible and ineligible costs.", vi: "Gộp tiền tài trợ vào ngân sách chung của dự án để chi tiêu có thể chuyển tự do giữa khoản chi đủ và không đủ điều kiện." },
        { en: "Let the team rebuild timesheets and invoice records from memory when auditors ask for them, to keep daily work uninterrupted.", vi: "Để nhóm dựng lại bảng chấm công và hồ sơ hóa đơn từ trí nhớ khi kiểm toán viên yêu cầu, để công việc hằng ngày không bị gián đoạn." },
        { en: "Use unspent grant funds to cover an overrun on another company project, because the money is already inside the organisation.", vi: "Dùng phần tài trợ chưa chi để bù vượt chi của một dự án khác trong công ty, vì tiền đã nằm trong tổ chức." },
        { en: "Agree the reporting calendar and retention rules with finance and the grant body, and keep audit evidence organised for the whole period.", vi: "Thống nhất lịch báo cáo và quy tắc lưu trữ với tài chính và cơ quan tài trợ, đồng thời giữ bằng chứng kiểm toán có tổ chức trong toàn bộ thời hạn." }
      ],
      a: [0, 4],
      exp: "Đáp án đúng: thiết lập mã chi phí khớp với các loại chi đủ điều kiện để theo dõi ngay từ đầu, và thống nhất lịch báo cáo, quy tắc lưu trữ rồi giữ bằng chứng có tổ chức suốt thời hạn kiểm toán. Phải chọn đủ cả hai. Gộp tiền vào ngân sách chung làm mất khả năng chứng minh chi tiêu đủ điều kiện. Dựng lại hồ sơ từ trí nhớ là thiếu trung thực và không đáp ứng yêu cầu chứng từ. Dùng tiền tài trợ cho dự án khác vi phạm điều kiện của thỏa thuận."
    },
    {
      id: "B46", domain: "business", area: "scope", topic: "Động thái đối thủ và backlog",
      q: {
        en: "A competitor releases an AI-assisted search feature that is widely praised on social media. Executives press the product owner of an agile retail app to add a copy of it in the next sprint. What should the project manager do?",
        vi: "Một đối thủ phát hành tính năng tìm kiếm có AI hỗ trợ được khen ngợi rộng rãi trên mạng xã hội. Ban lãnh đạo gây áp lực lên product owner của ứng dụng bán lẻ agile để thêm bản sao của tính năng đó vào sprint kế tiếp. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Add the copy to the next sprint at once, because matching a competitor's feature is the safest way to protect market share.", vi: "Thêm bản sao vào sprint kế tiếp ngay, vì sao chép tính năng của đối thủ là cách an toàn nhất để giữ thị phần." },
        { en: "Help the product owner assess market data on its value, reprioritise the backlog against the vision, and explain the outcome clearly.", vi: "Giúp product owner đánh giá dữ liệu thị trường về giá trị của tính năng, sắp xếp lại ưu tiên backlog theo tầm nhìn sản phẩm và giải thích kết quả một cách rõ ràng." },
        { en: "Tell the executives that the backlog is fixed and that no response to competitor moves can be considered until the release ends.", vi: "Nói với ban lãnh đạo rằng backlog đã cố định và không thể xem xét phản ứng trước động thái của đối thủ cho đến khi hết đợt phát hành." },
        { en: "Ask the team to estimate the copy during the current sprint and add it to that sprint's scope if the estimate looks small.", vi: "Yêu cầu nhóm ước lượng bản sao ngay trong sprint hiện tại và thêm vào phạm vi sprint đó nếu ước lượng có vẻ nhỏ." }
      ],
      a: 1,
      exp: "Đáp án đúng: product backlog được sắp xếp lại theo giá trị, nên cần dùng dữ liệu thị trường để đánh giá giá trị của tính năng, đối chiếu với tầm nhìn sản phẩm rồi giải thích quyết định cho lãnh đạo. Sao chép ngay chỉ vì đối thủ làm là ưu tiên theo áp lực, không theo giá trị. Nói backlog cố định là hiểu sai agile, vì product backlog luôn được tinh chỉnh theo thay đổi bên ngoài. Nhét thêm việc vào sprint đang chạy phá vỡ mục tiêu sprint và cam kết của nhóm."
    },
    {
      id: "B47", domain: "business", area: "schedule", topic: "Thời hạn tuân thủ do luật định",
      q: {
        en: "A tax authority will make e-invoicing mandatory for all businesses on a fixed date nine weeks away. The team's project to upgrade an accounting product has 14 planned features, only four of which are needed to meet the mandate. What should the project manager do?",
        vi: "Cơ quan thuế sẽ bắt buộc dùng hóa đơn điện tử với mọi doanh nghiệp vào một ngày cố định cách đây chín tuần. Dự án nâng cấp sản phẩm kế toán của nhóm có 14 tính năng kế hoạch, chỉ bốn tính năng cần để đáp ứng quy định. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Plan back from the legal date, schedule the four mandatory features first, and agree with the sponsor which others move later.", vi: "Lập kế hoạch lùi từ ngày luật định, xếp bốn tính năng bắt buộc làm trước và thống nhất với nhà tài trợ những tính năng nào dời lại sau." },
        { en: "Keep the planned order of all 14 features and ask the team to work overtime so the mandate is also met on the legal date.", vi: "Giữ nguyên thứ tự kế hoạch của cả 14 tính năng và yêu cầu nhóm làm thêm giờ để cũng đáp ứng quy định đúng ngày luật định." },
        { en: "Ask the tax authority for an extension for the project, because vendors with unfinished products are usually given a special exemption.", vi: "Xin cơ quan thuế gia hạn cho dự án, vì các nhà cung cấp có sản phẩm chưa xong thường được miễn trừ đặc biệt." },
        { en: "Release all 14 features together after the deadline and let customers face the compliance penalty, because partial delivery harms quality.", vi: "Phát hành cả 14 tính năng cùng nhau sau hạn chót và để khách hàng chịu phạt do không tuân thủ, vì giao từng phần làm giảm chất lượng." }
      ],
      a: 0,
      exp: "Đáp án đúng: ngày luật định là ràng buộc cứng, nên lập kế hoạch lùi từ ngày đó, làm các tính năng bắt buộc trước và thống nhất với nhà tài trợ việc dời các tính năng còn lại, đúng tinh thần phát hành theo giá trị. Giữ nguyên thứ tự cả 14 tính năng và ép làm thêm giờ gây quá tải mà vẫn dễ trễ phần bắt buộc. Xin gia hạn dựa trên giả định miễn trừ là thiếu căn cứ và đẩy rủi ro sang bên ngoài. Phát hành sau hạn chót khiến khách hàng vi phạm quy định và làm hỏng giá trị sản phẩm."
    },
    {
      id: "B48", domain: "business", area: "resource", topic: "Tự động hóa và tái đào tạo nhân sự",
      q: {
        en: "A project will automate monthly reconciliation using robotic process automation, removing most of the manual work of 12 finance clerks. Several clerks have become withdrawn and the team's accuracy is dropping. What should the project manager do FIRST?",
        vi: "Một dự án sẽ tự động hóa đối chiếu hằng tháng bằng tự động hóa quy trình bằng robot (RPA), loại bỏ phần lớn công việc thủ công của 12 nhân viên kế toán. Một số nhân viên trở nên thu mình và độ chính xác của nhóm giảm. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Replace the withdrawn clerks with temporary contractors who are not worried about the change, so the automation build is not disrupted.", vi: "Thay các nhân viên thu mình bằng nhà thầu tạm thời không lo lắng về thay đổi, để việc xây dựng tự động hóa không bị gián đoạn." },
        { en: "Work with HR and the finance manager to be open about role impacts and offer reskilling or redeployment to affected clerks.", vi: "Phối hợp với nhân sự và trưởng bộ phận tài chính để minh bạch về tác động vai trò và đề xuất đào tạo lại hoặc điều chuyển cho nhân viên bị ảnh hưởng." },
        { en: "Delay all communication about role impacts until the automation is live, to avoid feeding anxiety before any decisions are final.", vi: "Trì hoãn mọi thông tin về tác động vai trò cho đến khi tự động hóa vận hành, để tránh làm tăng lo lắng khi chưa có quyết định cuối." },
        { en: "Tell the clerks the automation is mandatory and that resistance will be noted in their reviews, to protect the schedule.", vi: "Nói với nhân viên rằng tự động hóa là bắt buộc và sự phản đối sẽ được ghi vào đánh giá của họ, để bảo vệ tiến độ." }
      ],
      a: 1,
      exp: "Đáp án đúng: nỗi lo mất việc là nguyên nhân gốc, nên cần minh bạch về tác động vai trò và cùng nhân sự, quản lý đưa ra lộ trình đào tạo lại hoặc điều chuyển, vừa duy trì năng lực vừa giữ niềm tin. Thay người bằng nhà thầu chỉ né vấn đề và mất tri thức nghiệp vụ. Trì hoãn thông tin làm tin đồn lan rộng và tăng bất an. Dọa ghi vào đánh giá là ép buộc, làm giảm động lực và gây phản kháng mạnh hơn."
    },
    {
      id: "B49", domain: "business", area: "communications", topic: "Truyền thông thay đổi đa quốc gia",
      q: {
        en: "A regional bank is rolling out a new mobile-banking workflow across Vietnam, Malaysia and Indonesia. Headquarters sends one English announcement, and local teams interpret it differently, causing confusion. What should the project manager do?",
        vi: "Một ngân hàng khu vực đang triển khai quy trình mobile banking mới tại Việt Nam, Malaysia và Indonesia. Trụ sở gửi một thông báo tiếng Anh duy nhất và các nhóm địa phương hiểu khác nhau, gây nhầm lẫn. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Tailor the messages for each country with local change agents, using local languages and channels, and gather feedback.", vi: "Điều chỉnh thông điệp cho từng quốc gia cùng các tác nhân thay đổi địa phương, dùng ngôn ngữ và kênh của địa phương, và thu thập phản hồi." },
        { en: "Resend the English announcement more often, since repeating one message eventually produces the same understanding everywhere.", vi: "Gửi lại thông báo tiếng Anh thường xuyên hơn, vì lặp lại một thông điệp rốt cuộc sẽ tạo ra cùng sự hiểu ở mọi nơi." },
        { en: "Let each country head write an independent message so it is fast, without alignment to the central change plan or other countries.", vi: "Để trưởng mỗi quốc gia tự viết thông điệp riêng cho nhanh, không cần thống nhất với kế hoạch thay đổi trung tâm hay các nước khác." },
        { en: "Switch to written email notices only, because a written record removes differences in interpretation between the three countries.", vi: "Chuyển sang chỉ gửi thông báo email bằng văn bản, vì bản ghi bằng văn bản loại bỏ khác biệt trong cách hiểu giữa ba quốc gia." }
      ],
      a: 0,
      exp: "Đáp án đúng: truyền thông thay đổi hiệu quả cần điều chỉnh theo ngôn ngữ, văn hóa và kênh của từng nơi, dùng tác nhân thay đổi địa phương và vòng phản hồi để kiểm tra mức độ hiểu. Gửi lại cùng thông điệp tiếng Anh không giải quyết nguyên nhân hiểu sai. Để từng nước tự viết riêng làm mất tính nhất quán với kế hoạch thay đổi chung và dễ sinh thông điệp mâu thuẫn. Chỉ dùng email văn bản vẫn một chiều, không loại bỏ khác biệt diễn giải."
    },
    {
      id: "B50", domain: "business", area: "integration", topic: "Thuế quan làm lệch business case",
      q: {
        en: "A fixed-price plant automation project is 40% complete when a new import tariff doubles the cost of the remaining imported components. The business case assumed a three-year payback. What should the project manager do FIRST?",
        vi: "Một dự án tự động hóa nhà máy giá cố định đã hoàn thành 40% thì một loại thuế nhập khẩu mới làm chi phí các linh kiện nhập khẩu còn lại tăng gấp đôi. Business case giả định thời gian hoàn vốn ba năm. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Ask the vendor to absorb the tariff increase and keep executing the baseline, since the price was agreed before the tariff.", vi: "Yêu cầu nhà cung cấp chịu phần tăng thuế và tiếp tục thực hiện theo đường cơ sở, vì giá được thỏa thuận trước khi có thuế." },
        { en: "Reduce the remaining scope to the cheapest components so the project stays within the original budget and payback target.", vi: "Cắt phạm vi còn lại xuống các linh kiện rẻ nhất để dự án vẫn nằm trong ngân sách và mục tiêu hoàn vốn ban đầu." },
        { en: "Recommend cancelling the project immediately, since the assumptions behind the original business case are no longer valid.", vi: "Đề xuất hủy dự án ngay lập tức, vì các giả định của business case ban đầu không còn đúng." },
        { en: "Re-assess the business case with the updated cost data and present continue, change or stop options to the steering committee.", vi: "Đánh giá lại business case bằng dữ liệu chi phí đã cập nhật và trình ban chỉ đạo các phương án tiếp tục, điều chỉnh hoặc dừng." }
      ],
      a: 3,
      exp: "Đáp án đúng: khi giả định nền tảng của business case thay đổi do yếu tố bên ngoài, quản lý dự án phải cập nhật số liệu chi phí và lợi ích, đánh giá lại tính khả thi rồi trình các phương án để ban chỉ đạo (cơ quan có thẩm quyền) quyết định tiếp tục, điều chỉnh hay dừng. Bắt nhà cung cấp gánh thuế là giả định không có cơ sở khi chưa xem điều khoản hợp đồng. Tự cắt phạm vi sang linh kiện rẻ nhất có thể làm hỏng lợi ích kỳ vọng và vượt thẩm quyền, vì phải qua kiểm soát thay đổi. Đề xuất hủy ngay là leo thang quá sớm, khi chưa phân tích xem dự án còn mang lại giá trị hay không."
    },
    {
      id: "B51", domain: "process", area: "integration", topic: "Thành công dự án và thành công sản phẩm",
      q: {
        en: "In an agile program, every release of a new customer app was delivered on time and within budget, yet only 12% of customers use it against a 60% benefit target. What is MOST appropriate for the project manager to do?",
        vi: "Trong một chương trình agile, mọi bản phát hành của ứng dụng khách hàng mới đều đúng hạn và trong ngân sách, nhưng chỉ 12% khách hàng sử dụng so với mục tiêu lợi ích 60%. Quản lý dự án nên làm gì là phù hợp nhất?"
      },
      opts: [
        { en: "Report the project as successful because schedule and budget targets were met, and leave the adoption problem to the marketing department to solve.", vi: "Báo cáo dự án thành công vì đạt mục tiêu tiến độ và ngân sách, và để bộ phận marketing tự giải quyết vấn đề mức sử dụng thấp." },
        { en: "Add more features to the next releases quickly, on the assumption that a richer app will lift adoption toward the 60% target.", vi: "Nhanh chóng thêm nhiều tính năng vào các bản phát hành tới, với giả định ứng dụng phong phú hơn sẽ kéo mức sử dụng lên gần mục tiêu 60%." },
        { en: "Study with users why adoption is low, then work with the product owner and sponsor to reprioritise the backlog toward the benefit target.", vi: "Tìm hiểu cùng người dùng vì sao mức sử dụng thấp, rồi phối hợp với product owner và nhà tài trợ ưu tiên lại backlog theo mục tiêu lợi ích." },
        { en: "Hold the planned closure of the project and wait for the annual business review before anyone looks at the adoption results.", vi: "Giữ nguyên kế hoạch đóng dự án và chờ buổi rà soát kinh doanh hằng năm rồi mới ai đó xem kết quả mức sử dụng." }
      ],
      a: 2,
      exp: "Đáp án đúng: thành công của dự án (đúng tiến độ, ngân sách) khác với thành công của sản phẩm (đạt lợi ích kinh doanh). Trong agile, giá trị được đo bằng kết quả, nên cần tìm nguyên nhân từ người dùng và ưu tiên lại backlog cùng product owner và nhà tài trợ. Báo cáo thành công chỉ dựa trên tiến độ và ngân sách bỏ qua lợi ích mà dự án được lập ra để tạo ra. Thêm tính năng theo giả định mà không có dữ liệu có thể làm lãng phí công sức. Chờ rà soát hằng năm là phản ứng quá muộn so với tinh thần phản hồi liên tục của agile."
    },
    {
      id: "B52", domain: "business", area: "integration", topic: "Sắc lệnh mới trong lúc triển khai",
      q: {
        en: "During execution of a hospital information system project, the health ministry issues a decree requiring electronic prescriptions to carry a digital signature within nine months. Go-live is in twelve months and the scope baseline has no signature function. What should the project manager do FIRST?",
        vi: "Trong lúc thực hiện dự án hệ thống thông tin bệnh viện, bộ y tế ban hành sắc lệnh yêu cầu đơn thuốc điện tử phải có chữ ký số trong vòng chín tháng. Go-live sau mười hai tháng và đường cơ sở phạm vi chưa có chức năng chữ ký. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Tell the team to start building the signature function immediately so the system is compliant before the decree takes effect.", vi: "Yêu cầu nhóm bắt đầu xây dựng chức năng chữ ký ngay để hệ thống tuân thủ trước khi sắc lệnh có hiệu lực." },
        { en: "Analyse the decree's impact on scope, schedule and cost with legal and clinical experts, then submit a change request for approval.", vi: "Phân tích tác động của sắc lệnh lên phạm vi, tiến độ, chi phí cùng chuyên gia pháp lý và lâm sàng, rồi nộp yêu cầu thay đổi để phê duyệt." },
        { en: "Wait until closer to go-live and then check whether the ministry has granted an extension for systems already under development.", vi: "Chờ đến gần go-live rồi kiểm tra xem bộ có gia hạn cho các hệ thống đang phát triển hay không." },
        { en: "Tell the sponsor the decree is outside the baselined scope and that the hospital should handle compliance after go-live, at its own cost.", vi: "Báo nhà tài trợ rằng sắc lệnh nằm ngoài phạm vi đã chốt và bệnh viện nên tự lo tuân thủ sau go-live, bằng chi phí của mình." }
      ],
      a: 1,
      exp: "Đáp án đúng: thay đổi pháp lý là yếu tố bên ngoài bắt buộc, nên bước đầu tiên là phân tích tác động với chuyên gia rồi đưa vào kiểm soát thay đổi tích hợp (integrated change control) để được phê duyệt. Bắt tay làm ngay khi chưa có yêu cầu thay đổi được duyệt là vượt quy trình và có thể sai phạm vi. Chờ gần go-live là bị động, có thể không còn thời gian xử lý và không có gì đảm bảo sẽ được gia hạn. Đẩy trách nhiệm tuân thủ sang bệnh viện sau go-live khiến hệ thống bàn giao không đáp ứng quy định và không phải cách hợp tác với nhà tài trợ."
    },
    {
      id: "B53", domain: "process", area: "integration", topic: "Đo giá trị bằng kết quả thay vì sản lượng",
      q: {
        en: "In an agile program, the weekly report shows steady velocity and many features released, but the sponsor says she cannot tell whether the product is creating business value. What should the project manager do?",
        vi: "Trong một chương trình agile, báo cáo hằng tuần cho thấy velocity ổn định và nhiều tính năng được phát hành, nhưng nhà tài trợ nói bà không biết sản phẩm có tạo ra giá trị kinh doanh hay không. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Agree outcome-based measures with the sponsor and product owner, such as conversion rate or support-call reduction, and report them clearly after each release.", vi: "Thống nhất với nhà tài trợ và product owner các thước đo theo kết quả, như tỷ lệ chuyển đổi hoặc mức giảm cuộc gọi hỗ trợ, và báo cáo rõ ràng sau mỗi bản phát hành." },
        { en: "Add more output metrics such as story points per person and features per quarter, so the sponsor can see more detailed productivity data.", vi: "Thêm nhiều chỉ số sản lượng như story point theo từng người và số tính năng mỗi quý, để nhà tài trợ thấy dữ liệu năng suất chi tiết hơn." },
        { en: "Explain that business value is the sponsor's responsibility to measure and that the team is accountable only for delivering the committed backlog items.", vi: "Giải thích rằng đo giá trị kinh doanh là trách nhiệm của nhà tài trợ và nhóm chỉ chịu trách nhiệm giao các hạng mục backlog đã cam kết." },
        { en: "Replace the weekly report with a single end-of-year benefits report so the team can concentrate on delivery without reporting overhead.", vi: "Thay báo cáo hằng tuần bằng một báo cáo lợi ích cuối năm để nhóm tập trung giao hàng mà không tốn công báo cáo." }
      ],
      a: 0,
      exp: "Đáp án đúng: giá trị phải được đo bằng kết quả (outcome) gắn với mục tiêu kinh doanh, thống nhất với nhà tài trợ và product owner, và báo cáo đều đặn để điều chỉnh backlog. Thêm chỉ số sản lượng như story point hay số tính năng vẫn chỉ cho biết nhóm làm được bao nhiêu, không cho biết giá trị tạo ra. Đẩy việc đo giá trị cho nhà tài trợ làm đứt mạch trách nhiệm chung về lợi ích. Báo cáo lợi ích một lần cuối năm làm mất cơ hội thích ứng sớm, trái với agile."
    },
    {
      id: "B54", domain: "business", area: "integration", topic: "Tắc nghẽn quyết định ở ban chỉ đạo",
      q: {
        en: "Two steering committee members, from sales and operations, disagree on which of two initiatives should receive the last development capacity of the quarter. The decision has been deferred for three meetings. What should the project manager do?",
        vi: "Hai thành viên ban chỉ đạo, một từ kinh doanh và một từ vận hành, bất đồng về việc sáng kiến nào nhận phần năng lực phát triển cuối cùng của quý. Quyết định đã bị hoãn ba cuộc họp. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Choose the cheaper initiative yourself and inform the committee afterwards, so that no further meetings are lost to the deadlock.", vi: "Tự chọn sáng kiến rẻ hơn và báo cho ban chỉ đạo sau, để không mất thêm cuộc họp nào vì bế tắc." },
        { en: "Compare both initiatives against the approved strategic criteria, show the cost of further delay, and ask the chair to decide.", vi: "So sánh hai sáng kiến theo tiêu chí chiến lược đã duyệt, nêu chi phí của việc tiếp tục trì hoãn, và đề nghị chủ tọa quyết định." },
        { en: "Split the capacity equally between the two initiatives so that neither executive is disappointed and both teams can keep working.", vi: "Chia đều năng lực cho hai sáng kiến để không lãnh đạo nào thất vọng và cả hai nhóm đều tiếp tục làm việc." },
        { en: "Escalate the disagreement directly to the chief executive, bypassing the committee chair, to obtain a faster final ruling on priority.", vi: "Chuyển bất đồng thẳng lên tổng giám đốc, bỏ qua chủ tọa ban chỉ đạo, để có phán quyết cuối cùng nhanh hơn về thứ tự ưu tiên." }
      ],
      a: 1,
      exp: "Đáp án đúng: quản lý dự án hỗ trợ quản trị bằng cách chuẩn bị phân tích khách quan theo tiêu chí chiến lược đã được phê duyệt, làm rõ chi phí của sự trì hoãn, rồi để người có thẩm quyền (chủ tọa) ra quyết định. Tự quyết định là vượt thẩm quyền, vì ưu tiên nguồn lực thuộc về ban chỉ đạo. Chia đều năng lực là thỏa hiệp không dựa trên giá trị và có thể làm cả hai sáng kiến đều không hoàn thành. Bỏ qua chủ tọa để đi thẳng lên tổng giám đốc là leo thang sai kênh và làm tổn hại quản trị."
    },
    {
      id: "B55", domain: "business", area: "stakeholder", topic: "Đánh giá mức sẵn sàng thay đổi",
      q: {
        en: "A manufacturer will replace paper-based shop-floor reporting with a tablet-based system in four months. Before finalising the rollout plan, the project manager wants to know how prepared the operators and supervisors are. What is the BEST approach?",
        vi: "Một nhà sản xuất sẽ thay báo cáo giấy ở xưởng bằng hệ thống trên máy tính bảng sau bốn tháng. Trước khi chốt kế hoạch triển khai, quản lý dự án muốn biết công nhân vận hành và giám sát đã sẵn sàng đến đâu. Cách tiếp cận tốt nhất là gì?"
      },
      opts: [
        { en: "Run a readiness assessment with surveys, interviews and floor observation, then tailor training and communication to the gaps found.", vi: "Thực hiện đánh giá mức sẵn sàng bằng khảo sát, phỏng vấn và quan sát tại xưởng, rồi điều chỉnh đào tạo và truyền thông theo các khoảng trống tìm được." },
        { en: "Schedule the same two-hour classroom training for every operator and judge readiness afterwards by counting who attended each scheduled session.", vi: "Lên lịch cùng một buổi đào tạo hai giờ trên lớp cho mọi công nhân và đánh giá mức sẵn sàng sau đó bằng số người tham dự mỗi buổi." },
        { en: "Ask each shift supervisor whether the operators are ready and use their verbal assurance as the basis of the rollout plan.", vi: "Hỏi từng giám sát ca xem công nhân đã sẵn sàng chưa và dùng lời xác nhận miệng của họ làm cơ sở cho kế hoạch triển khai." },
        { en: "Go live on all lines at once as planned and treat the support calls in the first month as the readiness assessment, adjusting afterwards.", vi: "Go-live đồng loạt ở mọi dây chuyền như kế hoạch và coi các cuộc gọi hỗ trợ trong tháng đầu là đánh giá mức sẵn sàng, rồi điều chỉnh sau." }
      ],
      a: 0,
      exp: "Đáp án đúng: đánh giá mức sẵn sàng thay đổi (change readiness) trước khi triển khai, dùng nhiều nguồn dữ liệu như khảo sát, phỏng vấn, quan sát, rồi điều chỉnh kế hoạch đào tạo và truyền thông theo khoảng trống. Một khóa đào tạo giống nhau cho mọi người và đo bằng số người dự chỉ đo sự hiện diện, không đo năng lực hay thái độ. Lời xác nhận miệng của giám sát là ý kiến chủ quan, không đại diện cho công nhân. Go-live đồng loạt rồi đánh giá sau là phát hiện vấn đề quá muộn, khi rủi ro đã trở thành sự cố."
    },
    {
      id: "B56", domain: "business", area: "stakeholder", topic: "Hội đồng lao động và tự động hóa",
      q: {
        en: "A logistics company in Germany plans automated sorting that will remove about 15% of manual roles within a year. National labour law gives the works council a right to be consulted on such changes. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Một công ty logistics ở Đức dự định tự động hóa khâu phân loại, sẽ bỏ khoảng 15% vị trí thủ công trong một năm. Luật lao động quốc gia trao cho hội đồng lao động (works council) quyền được tham vấn về những thay đổi như vậy. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Finalise the implementation schedule and staffing model first, then brief the works council once the approved plan is ready to announce.", vi: "Chốt lịch triển khai và mô hình nhân sự trước, rồi mới thông báo cho hội đồng lao động khi kế hoạch đã duyệt sẵn sàng công bố." },
        { en: "Engage the works council early, share the impact assessment, and agree the consultation timeline before committing to deployment dates.", vi: "Làm việc sớm với hội đồng lao động, chia sẻ đánh giá tác động, và thống nhất lịch tham vấn trước khi cam kết ngày triển khai." },
        { en: "Ask HR to inform individual employees about the role changes directly before contacting the works council, to keep the process quick.", vi: "Nhờ bộ phận nhân sự thông báo trực tiếp cho từng nhân viên về thay đổi vị trí trước khi liên hệ hội đồng lao động, để quy trình nhanh gọn." },
        { en: "Treat the consultation as a matter for the legal team only and keep the project team out of every discussion with employee representatives.", vi: "Coi việc tham vấn chỉ là việc của nhóm pháp lý và để nhóm dự án đứng ngoài mọi cuộc thảo luận với đại diện người lao động." },
        { en: "Work with HR and employee representatives on retraining and redeployment options, and reflect the agreed measures in the change plan.", vi: "Cùng nhân sự và đại diện người lao động xây dựng các phương án đào tạo lại và bố trí lại, và đưa các biện pháp đã thống nhất vào kế hoạch thay đổi." }
      ],
      a: [1, 4],
      exp: "Đáp án đúng: tham vấn sớm với hội đồng lao động đúng quy định pháp luật và cùng xây dựng phương án đào tạo lại, bố trí lại rồi đưa vào kế hoạch thay đổi. Phải chọn đủ cả hai đáp án đúng. Thông báo cho hội đồng sau khi đã chốt kế hoạch biến tham vấn thành hình thức và có thể vi phạm luật. Thông báo cho từng nhân viên trước khi gặp đại diện của họ làm mất niềm tin và bỏ qua quyền được tham vấn. Để việc tham vấn chỉ cho nhóm pháp lý khiến dự án thiếu hiểu biết về mối quan tâm của người lao động và không thể điều chỉnh kế hoạch thích hợp."
    },
    {
      id: "B57", domain: "business", area: "risk", topic: "Gián đoạn chuỗi cung ứng địa chính trị",
      q: {
        en: "A medical device project depends on a single supplier in a region where political tension is rising and export restrictions have been announced. The key component has a 20-week lead time. Which action is MOST appropriate for the project manager?",
        vi: "Một dự án thiết bị y tế phụ thuộc vào một nhà cung cấp duy nhất ở khu vực đang căng thẳng chính trị và đã có thông báo hạn chế xuất khẩu. Linh kiện chính có thời gian giao hàng 20 tuần. Hành động nào là phù hợp nhất cho quản lý dự án?"
      },
      opts: [
        { en: "Order the full quantity from the single supplier at once and tell the sponsor afterwards, without assessing storage cost or alternatives.", vi: "Đặt toàn bộ số lượng từ nhà cung cấp duy nhất ngay và báo nhà tài trợ sau, mà không đánh giá chi phí lưu kho hay phương án thay thế." },
        { en: "Rely on the supplier's written assurance that deliveries will continue and take no further action unless a delay actually occurs.", vi: "Dựa vào cam kết bằng văn bản của nhà cung cấp rằng việc giao hàng sẽ tiếp tục và không làm gì thêm trừ khi thực sự xảy ra chậm trễ." },
        { en: "Replace the supplier at once with the lowest-priced alternative to remove the exposure, and qualify the new source after delivery.", vi: "Thay ngay nhà cung cấp bằng phương án giá thấp nhất để loại bỏ rủi ro, và thẩm định nguồn mới sau khi giao hàng." },
        { en: "Assess the likelihood and schedule impact in the risk register and develop response options, such as qualifying a second source.", vi: "Đánh giá khả năng xảy ra và tác động tiến độ trong sổ đăng ký rủi ro và xây dựng các phương án ứng phó, như thẩm định nguồn cung thứ hai." }
      ],
      a: 3,
      exp: "Đáp án đúng: đây là rủi ro bên ngoài (địa chính trị) nên cần nhận diện, phân tích xác suất và tác động rồi lập phương án ứng phó như thẩm định nhà cung cấp thứ hai (giảm thiểu), có tham vấn nhà tài trợ. Đặt toàn bộ hàng ngay khi chưa phân tích có thể làm kẹt vốn, tốn kho và vẫn không bảo vệ được phần còn lại. Chỉ dựa vào cam kết của nhà cung cấp là chấp nhận bị động, không kiểm soát được hạn chế xuất khẩu. Đổi nhà cung cấp rẻ nhất mà chưa thẩm định có thể gây rủi ro chất lượng và tuân thủ đối với thiết bị y tế."
    },
    {
      id: "B58", domain: "business", area: "risk", topic: "Dự thảo luật chưa ban hành",
      q: {
        en: "A fintech Scrum team is building a customer-data platform for several countries. A draft law requiring customer data to be stored within national borders is under parliamentary debate and may pass within six months. How should the project manager treat this?",
        vi: "Một nhóm Scrum fintech đang xây nền tảng dữ liệu khách hàng cho nhiều quốc gia. Một dự thảo luật yêu cầu lưu dữ liệu khách hàng trong lãnh thổ quốc gia đang được quốc hội tranh luận và có thể được thông qua trong sáu tháng. Quản lý dự án nên xử lý thế nào?"
      },
      opts: [
        { en: "Ignore the draft until it is published as final law, because only enacted laws create compliance obligations for the team.", vi: "Bỏ qua dự thảo cho đến khi được ban hành thành luật chính thức, vì chỉ luật đã ban hành mới tạo nghĩa vụ tuân thủ cho nhóm." },
        { en: "Redesign the whole architecture for national data storage immediately and postpone all other backlog work, to be fully ready if the law passes.", vi: "Thiết kế lại toàn bộ kiến trúc theo lưu trữ dữ liệu trong nước ngay và hoãn mọi việc backlog khác, để sẵn sàng hoàn toàn nếu luật được thông qua." },
        { en: "Log it as a risk, monitor the bill, set trigger points with a response plan, and keep the design adaptable in the backlog.", vi: "Ghi nhận thành rủi ro, theo dõi dự luật, đặt điểm kích hoạt cùng kế hoạch ứng phó, và giữ thiết kế linh hoạt trong backlog." },
        { en: "Ask the legal department to lobby the parliament against the draft law so the project can continue without changing its plan.", vi: "Đề nghị bộ phận pháp chế vận động quốc hội phản đối dự thảo để dự án tiếp tục mà không đổi kế hoạch." }
      ],
      a: 2,
      exp: "Đáp án đúng: dự thảo luật là rủi ro pháp lý bên ngoài chưa chắc chắn, nên đưa vào sổ rủi ro, theo dõi, xác định điểm kích hoạt (trigger) và kế hoạch ứng phó, đồng thời giữ kiến trúc đủ linh hoạt và đưa các hạng mục cần thiết vào backlog khi phù hợp. Bỏ qua cho đến khi luật có hiệu lực khiến dự án không còn thời gian đáp ứng. Thiết kế lại toàn bộ và hoãn mọi việc khác là phản ứng quá mức khi chưa chắc luật được thông qua. Vận động chống luật không thuộc vai trò dự án và không phải cách quản lý rủi ro tuân thủ."
    },
    {
      id: "B59", domain: "business", area: "risk", topic: "Công cụ AI công cộng và rò rỉ dữ liệu",
      q: {
        en: "A project manager discovers that some developers paste customer records from the test database into a public generative AI chatbot to speed up debugging. Company policy forbids sending customer data to unapproved external services. What should the project manager do FIRST?",
        vi: "Quản lý dự án phát hiện một số lập trình viên dán dữ liệu khách hàng từ cơ sở dữ liệu kiểm thử vào chatbot AI sinh nội dung công cộng để gỡ lỗi nhanh hơn. Chính sách công ty cấm gửi dữ liệu khách hàng cho dịch vụ bên ngoài chưa được duyệt. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Report the developers to HR for disciplinary action immediately and suspend their access, before anyone has established what data was actually shared.", vi: "Báo bộ phận nhân sự xử lý kỷ luật các lập trình viên ngay và đình chỉ quyền truy cập của họ, trước khi xác định được dữ liệu nào thực sự đã bị chia sẻ." },
        { en: "Send a policy reminder by email and carry on, because the chatbot provider claims that it does not retain what users submit to it.", vi: "Gửi email nhắc chính sách rồi tiếp tục, vì nhà cung cấp chatbot tuyên bố không lưu lại những gì người dùng gửi." },
        { en: "Prohibit every AI tool on the project from today, without consulting the security team or the developers about safer options.", vi: "Cấm mọi công cụ AI trong dự án từ hôm nay, mà không tham vấn nhóm bảo mật hay các lập trình viên về phương án an toàn hơn." },
        { en: "Stop the practice, report the possible exposure to the security and privacy teams as required, and arrange an approved debugging alternative.", vi: "Dừng việc này, báo khả năng lộ dữ liệu cho nhóm bảo mật và quyền riêng tư theo quy định, và sắp xếp phương án gỡ lỗi đã được duyệt." }
      ],
      a: 3,
      exp: "Đáp án đúng: cần chấm dứt hành vi vi phạm, báo ngay khả năng lộ dữ liệu cho các bộ phận có thẩm quyền (bảo mật, quyền riêng tư) theo quy trình xử lý sự cố, và cung cấp công cụ thay thế hợp lệ để nhóm vẫn làm việc hiệu quả. Kỷ luật và đình chỉ trước khi biết dữ liệu nào đã bị lộ là phản ứng vội, bỏ qua điều tra. Chỉ nhắc nhở qua email và tin lời nhà cung cấp là không xử lý sự cố tuân thủ. Cấm toàn bộ công cụ AI mà không bàn bạc làm mất lợi ích hợp lệ và không giải quyết gốc rễ."
    },
    {
      id: "B60", domain: "business", area: "procurement", topic: "Giấy phép mã nguồn mở của nhà cung cấp",
      q: {
        en: "A vendor delivered a custom module for a commercial software product. Legal review finds open-source components under a copyleft license that could require disclosure of the product's source code. What should the project manager do NEXT?",
        vi: "Một nhà cung cấp giao module tùy biến cho sản phẩm phần mềm thương mại. Rà soát pháp lý phát hiện các thành phần mã nguồn mở theo giấy phép copyleft có thể buộc phải công bố mã nguồn của sản phẩm. Quản lý dự án nên làm gì TIẾP THEO?"
      },
      opts: [
        { en: "Accept the module because the contract defines acceptance only by functional criteria, and raise the license question after the product is released.", vi: "Nghiệm thu module vì hợp đồng chỉ định nghĩa nghiệm thu theo tiêu chí chức năng, và nêu vấn đề giấy phép sau khi sản phẩm phát hành." },
        { en: "Inform the vendor and sponsor, have legal and procurement check the license against the contract, and agree remediation before acceptance.", vi: "Thông báo nhà cung cấp và nhà tài trợ, nhờ pháp lý và mua sắm đối chiếu giấy phép với hợp đồng, và thống nhất cách khắc phục trước khi nghiệm thu." },
        { en: "Remove the open-source components with your own team and say nothing to the vendor, to avoid damaging the working relationship.", vi: "Tự gỡ các thành phần mã nguồn mở cùng nhóm mình và không nói gì với nhà cung cấp, để tránh làm hỏng quan hệ làm việc." },
        { en: "Terminate the contract immediately for breach and restart procurement, because any license problem is automatic grounds for termination.", vi: "Chấm dứt hợp đồng ngay vì vi phạm và bắt đầu lại mua sắm, vì mọi vấn đề giấy phép đều tự động là căn cứ chấm dứt." }
      ],
      a: 1,
      exp: "Đáp án đúng: cần báo các bên liên quan, để bộ phận pháp lý và mua sắm xem xét điều khoản hợp đồng (bảo đảm sở hữu trí tuệ, bồi thường) và thống nhất biện pháp khắc phục trước khi nghiệm thu, vì nghiệm thu là điểm kiểm soát. Nghiệm thu rồi xử lý sau khiến rủi ro pháp lý đã nằm trong sản phẩm phát hành. Tự xử lý và giấu nhà cung cấp là thiếu minh bạch, làm mất quyền yêu cầu khắc phục theo hợp đồng. Chấm dứt ngay là phản ứng quá mức khi chưa xem xét điều khoản và khả năng khắc phục."
    },
    {
      id: "B61", domain: "business", area: "procurement", topic: "Điều khoản dữ liệu với nhà cung cấp đám mây",
      q: {
        en: "A retail bank selects a cloud provider for a customer analytics system. The provider's standard terms allow it to move data to any of its global data centres, but the bank's regulator requires customer data to stay in-country and demands audit rights. What should the project manager do?",
        vi: "Một ngân hàng bán lẻ chọn nhà cung cấp đám mây cho hệ thống phân tích khách hàng. Điều khoản chuẩn của nhà cung cấp cho phép chuyển dữ liệu đến bất kỳ trung tâm dữ liệu toàn cầu nào, nhưng cơ quan quản lý của ngân hàng yêu cầu dữ liệu khách hàng phải ở trong nước và có quyền kiểm toán. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Sign the standard terms to meet the procurement deadline, and ask the provider informally to keep the bank's data in-country wherever it is possible.", vi: "Ký điều khoản chuẩn để kịp hạn mua sắm, và đề nghị không chính thức nhà cung cấp giữ dữ liệu của ngân hàng trong nước khi có thể." },
        { en: "Choose the lowest-priced provider and rely on the bank's own encryption to satisfy the regulator, regardless of where the data is physically stored.", vi: "Chọn nhà cung cấp giá thấp nhất và dựa vào mã hóa của ngân hàng để đáp ứng cơ quan quản lý, bất kể dữ liệu được lưu vật lý ở đâu." },
        { en: "Work with legal and procurement to add data-location, audit and breach-notification clauses, or select a provider that will accept them.", vi: "Phối hợp với pháp lý và mua sắm để bổ sung điều khoản vị trí dữ liệu, kiểm toán và thông báo vi phạm, hoặc chọn nhà cung cấp chấp nhận chúng." },
        { en: "Keep the contract unchanged and ask the regulator to accept the provider's global compliance certificate instead of the stated requirements.", vi: "Giữ nguyên hợp đồng và đề nghị cơ quan quản lý chấp nhận chứng nhận tuân thủ toàn cầu của nhà cung cấp thay cho các yêu cầu đã nêu." }
      ],
      a: 2,
      exp: "Đáp án đúng: yêu cầu của cơ quan quản lý là ràng buộc bắt buộc, nên phải được ghi thành điều khoản hợp đồng (vị trí dữ liệu, quyền kiểm toán, thông báo vi phạm) hoặc chọn nhà cung cấp chấp nhận, với sự tham gia của pháp lý và mua sắm. Ký điều khoản chuẩn kèm đề nghị không chính thức không có giá trị ràng buộc. Mã hóa không thay thế yêu cầu lưu dữ liệu trong nước, và giá thấp nhất không phải tiêu chí duy nhất. Đề nghị cơ quan quản lý chấp nhận chứng nhận khác là đẩy trách nhiệm tuân thủ ra ngoài thay vì đáp ứng yêu cầu."
    },
    {
      id: "B62", domain: "business", area: "quality", topic: "Tiêu chuẩn khả năng tiếp cận trong agile",
      q: {
        en: "A public-sector Scrum team builds a citizen portal. A national law requires conformance with WCAG 2.1 AA accessibility standards before launch, yet accessibility has so far been a late 'nice to have' in the backlog. What should the project manager do?",
        vi: "Một nhóm Scrum khu vực công xây cổng thông tin cho công dân. Luật quốc gia yêu cầu tuân thủ tiêu chuẩn khả năng tiếp cận WCAG 2.1 AA trước khi ra mắt, nhưng đến nay khả năng tiếp cận chỉ là hạng mục 'có thì tốt' xếp cuối backlog. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Add accessibility criteria to the Definition of Done, test against them every sprint, and track conformance toward the legal launch requirement.", vi: "Đưa tiêu chí khả năng tiếp cận vào Definition of Done, kiểm thử theo đó ở mỗi sprint, và theo dõi mức tuân thủ so với yêu cầu pháp lý trước khi ra mắt." },
        { en: "Keep it as a late backlog item and run a single full accessibility audit in the last sprint before launch, then fix whatever the audit finds.", vi: "Giữ nó là hạng mục backlog muộn và chạy một lần kiểm toán khả năng tiếp cận đầy đủ ở sprint cuối trước khi ra mắt, rồi sửa những gì kiểm toán tìm ra." },
        { en: "Ask the product owner to waive the standard for the first release and plan the accessibility fixes into a later phase.", vi: "Đề nghị product owner miễn tiêu chuẩn cho bản phát hành đầu và đưa các sửa lỗi khả năng tiếp cận vào giai đoạn sau." },
        { en: "Hire an external consultant to certify the portal at the end and leave the team's way of working unchanged during development.", vi: "Thuê chuyên gia bên ngoài chứng nhận cổng thông tin ở cuối và giữ nguyên cách làm việc của nhóm trong lúc phát triển." }
      ],
      a: 0,
      exp: "Đáp án đúng: khi một tiêu chuẩn là yêu cầu pháp lý, cần xây nó vào chất lượng ngay từ đầu bằng cách đưa vào Definition of Done và kiểm thử mỗi sprint, theo dõi mức tuân thủ. Kiểm toán một lần ở sprint cuối dễ phát hiện lỗi quá muộn, sửa tốn kém và có thể trễ ngày ra mắt. Product owner không có quyền miễn một yêu cầu bắt buộc của luật. Chứng nhận bên ngoài ở cuối không thay đổi cách làm việc nên không ngăn được lỗi phát sinh trong quá trình phát triển."
    },
    {
      id: "B63", domain: "process", area: "cost", topic: "Tính ROI có chi phí vận hành",
      q: {
        en: "A project needs an initial investment of 300,000 USD plus 40,000 USD in running costs each year for three years. It is expected to deliver benefits of 210,000 USD per year for three years. Ignoring the time value of money, what is the ROI over the three years?",
        vi: "Một dự án cần khoản đầu tư ban đầu 300.000 USD cộng chi phí vận hành 40.000 USD mỗi năm trong ba năm. Dự án dự kiến mang lại lợi ích 210.000 USD mỗi năm trong ba năm. Bỏ qua giá trị thời gian của tiền, ROI trong ba năm là bao nhiêu?"
      },
      opts: [
        { en: "50%, because benefits of 630,000 less costs of 420,000, divided by those costs, give 0.5", vi: "50%, vì lợi ích 630.000 trừ chi phí 420.000, chia cho chi phí đó, được 0,5" },
        { en: "110%, because benefits of 630,000 less the 300,000 investment, divided by the investment, give 1.1", vi: "110%, vì lợi ích 630.000 trừ khoản đầu tư 300.000, chia cho khoản đầu tư, được 1,1" },
        { en: "150%, because total benefits of 630,000 divided by total costs of 420,000 give 1.5", vi: "150%, vì tổng lợi ích 630.000 chia cho tổng chi phí 420.000 được 1,5" },
        { en: "33%, because net benefit of 210,000 divided by total benefits of 630,000 gives 0.33", vi: "33%, vì lợi ích ròng 210.000 chia cho tổng lợi ích 630.000 được 0,33" }
      ],
      a: 0,
      exp: "Đáp án đúng: tổng chi phí = 300.000 + 3 x 40.000 = 420.000; tổng lợi ích = 3 x 210.000 = 630.000; lợi ích ròng = 210.000; ROI = 210.000 / 420.000 = 50%. Đáp án 110% bỏ qua chi phí vận hành, chỉ chia cho khoản đầu tư ban đầu. Đáp án 150% là tỷ lệ lợi ích - chi phí (BCR) chứ không phải ROI vì chưa trừ chi phí. Đáp án 33% chia lợi ích ròng cho tổng lợi ích, tức là biên lợi ích chứ không phải lợi nhuận trên chi phí đầu tư."
    },
    {
      id: "B64", domain: "business", area: "cost", topic: "Lạm phát vật liệu và ngân sách",
      q: {
        en: "Eight months into a 24-month office-building project, inflation pushes the price of steel and glass 9% above the estimate, and 60% of these materials are still to be bought. The sponsor expects the budget to hold. What should the project manager do?",
        vi: "Tám tháng sau khi bắt đầu dự án tòa nhà văn phòng 24 tháng, lạm phát đẩy giá thép và kính cao hơn dự toán 9%, và 60% vật liệu này vẫn chưa mua. Nhà tài trợ kỳ vọng ngân sách giữ nguyên. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Absorb the increase by asking the team to cut quality checks on the remaining materials, so that the original budget can be kept.", vi: "Hấp thụ phần tăng bằng cách yêu cầu nhóm cắt kiểm tra chất lượng vật liệu còn lại, để giữ ngân sách ban đầu." },
        { en: "Draw on the management reserve straight away without a change request or further approval, since inflation is outside the control of the project team.", vi: "Dùng ngay dự phòng quản lý mà không có yêu cầu thay đổi hay phê duyệt thêm, vì lạm phát nằm ngoài khả năng kiểm soát của nhóm dự án." },
        { en: "Quantify the forecast impact, explore options such as value engineering or early fixed-price purchase, and submit a change request for funding.", vi: "Định lượng tác động dự báo, xem xét các phương án như kỹ thuật giá trị hoặc mua sớm giá cố định, và nộp yêu cầu thay đổi để xin kinh phí." },
        { en: "Postpone buying the remaining materials until prices fall, without first checking the effect on schedule or the contract dates.", vi: "Hoãn mua vật liệu còn lại đến khi giá giảm, mà không kiểm tra trước ảnh hưởng đến tiến độ hay các ngày trong hợp đồng." }
      ],
      a: 2,
      exp: "Đáp án đúng: cần định lượng ảnh hưởng của lạm phát lên chi phí còn lại, tìm phương án giảm thiệt hại (kỹ thuật giá trị, mua sớm với giá cố định) rồi nộp yêu cầu thay đổi để được cấp thêm kinh phí hoặc dùng dự phòng đúng thẩm quyền. Cắt kiểm tra chất lượng để giữ ngân sách đánh đổi chất lượng và an toàn công trình. Dự phòng quản lý thuộc quyền nhà tài trợ hoặc tổ chức, phải được phê duyệt qua kiểm soát thay đổi. Hoãn mua chờ giá giảm là đánh cược, có thể làm trễ tiến độ và vi phạm hợp đồng."
    },
    {
      id: "B65", domain: "business", area: "scope", topic: "Hóa đơn điện tử tác động đến backlog",
      q: {
        en: "A product team in Vietnam is building an invoicing platform with Scrum. The tax authority announces a mandatory e-invoice format with a compliance date in five months, which affects several planned epics. Which THREE actions should the project manager take regarding the backlog? (Choose THREE.)",
        vi: "Một nhóm sản phẩm ở Việt Nam đang xây nền tảng hóa đơn bằng Scrum. Cơ quan thuế công bố định dạng hóa đơn điện tử bắt buộc với hạn tuân thủ sau năm tháng, ảnh hưởng đến một số epic đã lên kế hoạch. Quản lý dự án nên thực hiện BA hành động nào đối với backlog? (Chọn BA.)"
      },
      opts: [
        { en: "Analyse the regulation with compliance experts and translate its obligations into requirements and acceptance criteria.", vi: "Phân tích quy định cùng chuyên gia tuân thủ và chuyển các nghĩa vụ của nó thành yêu cầu và tiêu chí nghiệm thu." },
        { en: "Work with the product owner to add the compliance items to the backlog and prioritise them against the compliance date.", vi: "Cùng product owner đưa các hạng mục tuân thủ vào backlog và ưu tiên chúng theo hạn tuân thủ." },
        { en: "Review the existing roadmap and re-order or defer lower-value planned epics to create capacity for the mandatory work.", vi: "Rà soát lộ trình hiện có và sắp xếp lại hoặc hoãn các epic giá trị thấp hơn để tạo năng lực cho phần việc bắt buộc." },
        { en: "Insert the compliance work straight into the running sprint, replacing the sprint goal without the product owner's agreement.", vi: "Chèn việc tuân thủ thẳng vào sprint đang chạy, thay Sprint Goal mà không có sự đồng ý của product owner." },
        { en: "Delay all work on the new format until a month before the compliance date, then handle it as routine maintenance.", vi: "Trì hoãn mọi việc về định dạng mới đến một tháng trước hạn tuân thủ, rồi xử lý như bảo trì thường lệ." },
        { en: "Keep the backlog unchanged because the contract scope was signed before the announcement and only the client bears compliance risk.", vi: "Giữ nguyên backlog vì phạm vi hợp đồng đã ký trước thông báo và chỉ khách hàng chịu rủi ro tuân thủ." }
      ],
      a: [0, 1, 2],
      exp: "Đáp án đúng: dịch quy định thành yêu cầu rõ ràng, đưa vào backlog và ưu tiên cùng product owner theo hạn pháp lý, rồi rà soát lộ trình để tạo năng lực bằng cách sắp xếp lại hoặc hoãn việc giá trị thấp hơn. Phải chọn đủ cả ba đáp án đúng. Chèn việc vào sprint đang chạy và thay Sprint Goal mà không có product owner phá vỡ quy tắc của Scrum. Trì hoãn đến sát hạn để xử lý như bảo trì là quá rủi ro vì khối lượng và độ phức tạp chưa được ước tính. Giữ nguyên backlog với lý do hợp đồng bỏ qua yêu cầu pháp lý bắt buộc đối với sản phẩm."
    },
    {
      id: "B66", domain: "business", area: "scope", topic: "Tính năng bắt chước đối thủ và lợi ích",
      q: {
        en: "A sponsor sees that a competitor launched an AI chat assistant and asks the team to add a similar assistant at once. The benefits plan targets lower customer churn through faster order tracking, and the product owner has no evidence the assistant supports that target. What should the project manager do?",
        vi: "Nhà tài trợ thấy đối thủ vừa ra mắt trợ lý chat AI và yêu cầu nhóm thêm một trợ lý tương tự ngay. Kế hoạch lợi ích nhắm giảm tỷ lệ khách hàng rời bỏ nhờ theo dõi đơn hàng nhanh hơn, và product owner không có bằng chứng trợ lý hỗ trợ mục tiêu đó. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Put the assistant at the top of the backlog immediately, because the sponsor funds the project and competitive pressure is a valid enough reason to change priorities.", vi: "Đặt trợ lý lên đầu backlog ngay, vì nhà tài trợ cấp vốn dự án và áp lực cạnh tranh là lý do đủ để đổi ưu tiên." },
        { en: "Help the sponsor and product owner test the idea against the churn target with customer data, then prioritise it through the usual process.", vi: "Giúp nhà tài trợ và product owner kiểm chứng ý tưởng so với mục tiêu giảm rời bỏ bằng dữ liệu khách hàng, rồi ưu tiên theo quy trình thông thường." },
        { en: "Decline the request because it is outside the original scope statement and the sponsor cannot change scope after approval.", vi: "Từ chối yêu cầu vì nó nằm ngoài phát biểu phạm vi ban đầu và nhà tài trợ không thể đổi phạm vi sau khi đã duyệt." },
        { en: "Start a hidden side project for the assistant using spare team capacity, so the main backlog and the current sprint commitments are not disturbed.", vi: "Khởi động một dự án phụ ngầm cho trợ lý bằng năng lực dư của nhóm, để backlog chính và cam kết sprint hiện tại không bị ảnh hưởng." }
      ],
      a: 1,
      exp: "Đáp án đúng: thay đổi từ động thái của đối thủ cần được đánh giá theo mục tiêu lợi ích đã thống nhất, dựa trên dữ liệu, rồi ưu tiên qua quy trình bình thường (product owner, kiểm soát thay đổi). Đưa lên đầu backlog chỉ vì sức ép cạnh tranh bỏ qua việc kiểm chứng giá trị. Từ chối chỉ vì ngoài phạm vi ban đầu là cứng nhắc, vì phạm vi có thể thay đổi qua kiểm soát thay đổi. Dự án phụ ngầm dùng nguồn lực ngoài kế hoạch, thiếu minh bạch và vượt quản trị."
    },
    {
      id: "B67", domain: "business", area: "resource", topic: "Văn hóa tổ chức và thí điểm agile",
      q: {
        en: "A bank with a hierarchical, risk-averse culture launches an agile pilot. Teams are told to self-organise, but every decision still waits for approval from two levels of management, and velocity is low. What should the project manager do?",
        vi: "Một ngân hàng có văn hóa phân cấp, ngại rủi ro khởi động thí điểm agile. Các nhóm được yêu cầu tự tổ chức nhưng mọi quyết định vẫn chờ hai cấp quản lý phê duyệt, và velocity thấp. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Tell the teams to ignore management approvals and decide on their own, since self-organisation is a core principle of agile.", vi: "Bảo các nhóm bỏ qua phê duyệt của quản lý và tự quyết định, vì tự tổ chức là nguyên tắc cốt lõi của agile." },
        { en: "Cancel the pilot and return to predictive planning, because the organisational culture is clearly incompatible with agile ways of working.", vi: "Hủy thí điểm và quay lại lập kế hoạch dự đoán, vì văn hóa tổ chức rõ ràng không tương thích với cách làm việc agile." },
        { en: "Ask the teams to work harder and add more daily coordination meetings to make up for the delays caused by the approval waits.", vi: "Yêu cầu các nhóm làm việc chăm chỉ hơn và thêm họp điều phối hằng ngày để bù cho sự chậm trễ do chờ phê duyệt." },
        { en: "Work with leaders to agree decision boundaries the teams can own, show early results, and adjust the approach to fit the culture.", vi: "Làm việc với lãnh đạo để thống nhất ranh giới quyết định nhóm được tự quyết, cho thấy kết quả sớm, và điều chỉnh cách tiếp cận cho phù hợp văn hóa." }
      ],
      a: 3,
      exp: "Đáp án đúng: văn hóa là yếu tố của tổ chức, nên cần phối hợp với lãnh đạo để xác định ranh giới ra quyết định cho nhóm, chứng minh giá trị bằng kết quả sớm và điều chỉnh (tailor) cách tiếp cận cho phù hợp, có thể theo hướng lai. Bảo nhóm bỏ qua phê duyệt là phá vỡ quản trị và gây rủi ro cho nhóm. Hủy thí điểm vì văn hóa là kết luận vội, chưa thử thích ứng. Bắt làm chăm hơn và họp thêm không giải quyết nguyên nhân gốc là thẩm quyền ra quyết định bị đặt sai chỗ."
    },
    {
      id: "B68", domain: "business", area: "resource", topic: "Nhân sự có chứng chỉ theo yêu cầu chuẩn",
      q: {
        en: "A payment-processing project must meet an industry security standard that requires the cardholder-data environment to be configured and reviewed by certified security professionals. The team has no certified member and go-live is in four months. What should the project manager do?",
        vi: "Một dự án xử lý thanh toán phải đáp ứng tiêu chuẩn bảo mật ngành yêu cầu môi trường dữ liệu chủ thẻ do chuyên gia bảo mật có chứng chỉ cấu hình và rà soát. Nhóm chưa có thành viên nào có chứng chỉ và go-live sau bốn tháng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Ask the most experienced engineer to study the standard and configure the environment, then declare the team competent to meet the requirement.", vi: "Nhờ kỹ sư giàu kinh nghiệm nhất nghiên cứu tiêu chuẩn và cấu hình môi trường, rồi tuyên bố nhóm đủ năng lực đáp ứng yêu cầu." },
        { en: "Ask the sponsor to waive the certification requirement of the standard, because the go-live date has already been committed to the business.", vi: "Đề nghị nhà tài trợ miễn yêu cầu chứng chỉ của tiêu chuẩn, vì ngày go-live đã được cam kết với phía kinh doanh." },
        { en: "Identify the skills gap, then obtain certified staff through training, hiring or a qualified contractor, and update the resource plan and budget.", vi: "Xác định khoảng trống kỹ năng, rồi có nhân sự có chứng chỉ qua đào tạo, tuyển dụng hoặc nhà thầu đủ điều kiện, và cập nhật kế hoạch nguồn lực và ngân sách." },
        { en: "Move the certification step to after go-live, when the production environment can be reviewed together with its first live transactions.", vi: "Chuyển bước chứng nhận sang sau go-live, khi môi trường sản xuất có thể được rà soát cùng các giao dịch thực đầu tiên." }
      ],
      a: 2,
      exp: "Đáp án đúng: cần nhận diện khoảng trống năng lực so với yêu cầu tuân thủ, rồi bổ sung nhân sự có chứng chỉ bằng đào tạo, tuyển dụng hoặc nhà thầu, đồng thời cập nhật kế hoạch nguồn lực và ngân sách theo kiểm soát thay đổi. Một kỹ sư tự học rồi tự tuyên bố đủ năng lực không thỏa yêu cầu chứng chỉ độc lập của tiêu chuẩn. Nhà tài trợ không có thẩm quyền miễn một yêu cầu của tiêu chuẩn ngành, và cam kết ngày go-live không biện minh cho việc không tuân thủ. Chuyển chứng nhận sang sau go-live nghĩa là xử lý dữ liệu thẻ thật trong môi trường chưa đạt chuẩn."
    },
    {
      id: "B69", domain: "business", area: "communications", topic: "Truyền thông thay đổi hai chiều",
      q: {
        en: "A retailer is moving store staff from fixed schedules to an AI-based scheduling tool. A single company-wide email announced the change, and store managers now report anxiety and rumours. What should the project manager do to improve the change communication?",
        vi: "Một nhà bán lẻ chuyển nhân viên cửa hàng từ lịch cố định sang công cụ xếp lịch dựa trên AI. Một email toàn công ty duy nhất đã thông báo thay đổi, và các cửa hàng trưởng giờ báo về sự lo lắng và tin đồn. Quản lý dự án nên làm gì để cải thiện truyền thông thay đổi?"
      },
      opts: [
        { en: "Send a second company-wide email with the same content in more detail, and ask all staff to read it carefully and confirm.", vi: "Gửi email thứ hai toàn công ty với cùng nội dung chi tiết hơn, và yêu cầu mọi nhân viên đọc kỹ rồi xác nhận." },
        { en: "Leave the messaging to store managers without briefing material or training, because they know their own teams better than the project does.", vi: "Giao việc truyền thông cho cửa hàng trưởng mà không có tài liệu hay đào tạo, vì họ hiểu nhóm của mình hơn dự án." },
        { en: "Wait until the tool is live in all stores and rely on the results to convince staff that the change is a positive one.", vi: "Chờ đến khi công cụ chạy ở mọi cửa hàng và dựa vào kết quả để thuyết phục nhân viên rằng thay đổi là tích cực." },
        { en: "Tailor messages to each audience on what changes for them, use store managers as messengers, and add two-way feedback channels.", vi: "Điều chỉnh thông điệp cho từng nhóm đối tượng về điều thay đổi với họ, dùng cửa hàng trưởng làm người truyền đạt, và thêm kênh phản hồi hai chiều." }
      ],
      a: 3,
      exp: "Đáp án đúng: truyền thông thay đổi hiệu quả cần thông điệp phù hợp từng nhóm (điều gì thay đổi và ảnh hưởng gì đến họ), dùng quản lý trực tiếp làm người truyền đạt đáng tin cậy, và có kênh hai chiều để nghe lo ngại và dập tin đồn. Gửi thêm email cùng nội dung vẫn là truyền một chiều và không giải quyết lo lắng. Giao hoàn toàn cho cửa hàng trưởng mà không hỗ trợ dẫn đến thông điệp không nhất quán. Chờ kết quả sau triển khai là để tin đồn lan rộng và tạo kháng cự trước khi có bằng chứng."
    },
    {
      id: "B70", domain: "business", area: "integration", topic: "Business case mất hiệu lực giữa dự án",
      q: {
        en: "A telecom operator in Indonesia is 14 months into a 24-month predictive project to build a portal that activates physical SIM cards. The regulator now announces that all new customers must be onboarded with eSIM within 12 months, which makes most of the portal's expected benefits obsolete. About 60 percent of the budget is spent. What should the project manager do FIRST?",
        vi: "Một nhà mạng ở Indonesia đang ở tháng thứ 14 của dự án predictive kéo dài 24 tháng nhằm xây cổng kích hoạt SIM vật lý. Cơ quan quản lý vừa thông báo mọi khách hàng mới phải được đăng ký bằng eSIM trong vòng 12 tháng, khiến phần lớn lợi ích kỳ vọng của cổng này trở nên lỗi thời. Khoảng 60% ngân sách đã chi. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Reassess the business case against the new rule and take the revised benefits, costs and options to the steering committee.", vi: "Đánh giá lại business case theo quy định mới và đưa lợi ích, chi phí, các phương án đã cập nhật lên ban chỉ đạo." },
        { en: "Continue to completion because 60 percent of the budget is already spent and stopping now would waste the investment so far.", vi: "Tiếp tục đến khi hoàn thành vì 60% ngân sách đã chi và dừng lại bây giờ sẽ lãng phí khoản đầu tư từ trước đến nay." },
        { en: "Halt all work immediately and release the team to other projects to avoid spending more on a product that may lack value.", vi: "Dừng toàn bộ công việc ngay và trả nhóm về các dự án khác để tránh chi thêm cho một sản phẩm có thể không còn giá trị." },
        { en: "Add eSIM onboarding to the current scope straight away so the portal stays relevant, and inform the sponsor once the rework is done.", vi: "Thêm ngay tính năng đăng ký eSIM vào phạm vi hiện tại để cổng vẫn còn phù hợp, và báo nhà tài trợ sau khi làm lại xong." }
      ],
      a: 0,
      exp: "Đáp án đúng: khi môi trường bên ngoài thay đổi làm lợi ích kỳ vọng suy giảm, quản lý dự án phải đánh giá lại business case và đưa các phương án (tiếp tục, thu hẹp phạm vi, tạm dừng, chấm dứt) cho ban chỉ đạo quyết định dựa trên giá trị còn lại. Tiếp tục chỉ vì đã chi 60% là rơi vào bẫy chi phí chìm (sunk cost). Tự dừng toàn bộ công việc là vượt thẩm quyền và quyết định khi chưa phân tích. Tự thêm eSIM vào phạm vi bỏ qua kiểm soát thay đổi và việc xin phê duyệt của nhà tài trợ."
    },
    {
      id: "B71", domain: "process", area: "integration", topic: "Dự án thành công nhưng lợi ích chưa đạt",
      q: {
        en: "A retail bank in Malaysia delivered a mobile loan-application feature on time and on budget, and the project was formally closed. Six months later only 6 percent of applications use the feature against a 35 percent target in the benefits management plan. As the PMO advisor, what is the MOST appropriate next step?",
        vi: "Một ngân hàng bán lẻ ở Malaysia giao tính năng nộp hồ sơ vay trên di động đúng hạn, đúng ngân sách, và dự án đã được đóng chính thức. Sáu tháng sau chỉ 6% hồ sơ dùng tính năng này, trong khi kế hoạch quản lý lợi ích đặt mục tiêu 35%. Là cố vấn PMO, bước tiếp theo phù hợp NHẤT là gì?"
      },
      opts: [
        { en: "Report the project as fully successful because schedule and cost targets were met, and leave adoption to the business as an operational matter.", vi: "Báo cáo dự án hoàn toàn thành công vì đạt mục tiêu tiến độ và chi phí, và để việc sử dụng cho bộ phận kinh doanh như một vấn đề vận hành." },
        { en: "Reopen the closed project and allocate additional budget to the delivery team to rebuild the feature before analysing why customers avoid it.", vi: "Mở lại dự án đã đóng và cấp thêm ngân sách cho nhóm triển khai làm lại tính năng trước khi phân tích vì sao khách hàng né tránh." },
        { en: "Work with the benefits owner to analyse the adoption barriers and agree clear corrective actions, since the planned benefits are not being realised.", vi: "Phối hợp với chủ sở hữu lợi ích để phân tích rào cản sử dụng và thống nhất hành động khắc phục rõ ràng, vì lợi ích đã hoạch định chưa được hiện thực hóa." },
        { en: "Record the shortfall as a lesson learned for the delivery team only, because benefit tracking lies outside the scope of a closed project.", vi: "Ghi nhận phần thiếu hụt thành bài học chỉ cho nhóm triển khai, vì việc theo dõi lợi ích nằm ngoài phạm vi của một dự án đã đóng." }
      ],
      a: 2,
      exp: "Đáp án đúng: dự án thành công về tiến độ và chi phí chưa đồng nghĩa sản phẩm thành công; lợi ích chỉ có ý nghĩa khi được hiện thực hóa. PMO và chủ sở hữu lợi ích (benefits owner) cần cùng phân tích rào cản và đề ra hành động khắc phục. Coi như thành công rồi bỏ mặc việc sử dụng bỏ qua mục tiêu lợi ích trong kế hoạch. Mở lại dự án và làm lại khi chưa biết nguyên nhân là hành động trước khi phân tích. Chỉ ghi bài học cho nhóm triển khai thì không giúp đạt được lợi ích đã cam kết."
    },
    {
      id: "B72", domain: "process", area: "integration", topic: "Đo giá trị bằng kết quả thay vì sản lượng",
      q: {
        en: "A Scrum team at a Brazilian e-commerce company has raised its velocity by 25 percent over three sprints and met every sprint goal. However, checkout conversion has not changed since the redesign shipped. The product owner asks how the team should demonstrate value. What is the BEST approach?",
        vi: "Một nhóm Scrum tại công ty thương mại điện tử ở Brazil tăng velocity 25% qua ba sprint và đạt mọi sprint goal. Tuy nhiên tỷ lệ chuyển đổi ở bước thanh toán không đổi kể từ khi bản thiết kế mới được phát hành. Product owner hỏi nhóm nên chứng minh giá trị như thế nào. Cách tiếp cận TỐT NHẤT là gì?"
      },
      opts: [
        { en: "Set a higher velocity target for the next three sprints, since a growing story-point output is the most direct evidence of value delivered to customers.", vi: "Đặt mục tiêu velocity cao hơn cho ba sprint tới, vì sản lượng story point tăng là bằng chứng trực tiếp nhất về giá trị giao cho khách hàng." },
        { en: "Agree outcome measures such as checkout conversion with stakeholders, review them each sprint and reorder the backlog by their effect.", vi: "Thống nhất các thước đo kết quả như tỷ lệ chuyển đổi thanh toán với các bên liên quan, xem xét mỗi sprint và sắp xếp lại backlog theo tác động của chúng." },
        { en: "Report the count of features released each quarter as the primary value indicator, because stakeholders can verify output without further analysis.", vi: "Báo cáo số tính năng phát hành mỗi quý làm chỉ báo giá trị chính, vì các bên liên quan có thể kiểm chứng sản lượng mà không cần phân tích thêm." },
        { en: "Defer all value measurement until the final release is complete, so that the metrics reflect the finished product rather than partial increments.", vi: "Hoãn mọi việc đo giá trị đến khi bản phát hành cuối hoàn tất, để số liệu phản ánh sản phẩm hoàn chỉnh thay vì các increment từng phần." }
      ],
      a: 1,
      exp: "Đáp án đúng: trong agile, giá trị được đo bằng kết quả (outcome) cho khách hàng và doanh nghiệp, không phải sản lượng (output). Thống nhất thước đo kết quả với bên liên quan, xem lại mỗi sprint review và dùng chúng để sắp xếp ưu tiên backlog giúp nhóm điều chỉnh sớm. Tăng mục tiêu velocity chỉ đo lượng công việc, có thể dẫn đến làm nhiều mà không tạo giá trị. Đếm số tính năng cũng là thước đo sản lượng. Hoãn đo đến bản cuối đi ngược nguyên tắc phản hồi sớm và giao giá trị tăng dần."
    },
    {
      id: "B73", domain: "process", area: "integration", topic: "Đường cơ sở cho lợi ích trước khi triển khai",
      q: {
        en: "A logistics company in Vietnam will start a predictive project next month to automate warehouse picking. The benefits management plan promises a 30 percent reduction in order cycle time, but nobody has measured the current cycle time. What should the project manager do FIRST?",
        vi: "Một công ty logistics ở Việt Nam sắp bắt đầu dự án predictive vào tháng tới để tự động hóa việc lấy hàng trong kho. Kế hoạch quản lý lợi ích hứa giảm 30% thời gian xử lý đơn, nhưng chưa ai đo thời gian xử lý hiện tại. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Adopt the vendor's published industry average cycle time as the baseline, since it is available now and spares the operations staff extra measurement work.", vi: "Dùng thời gian xử lý trung bình ngành do nhà cung cấp công bố làm đường cơ sở, vì có sẵn ngay và đỡ cho bộ phận vận hành phải đo thêm." },
        { en: "Start the project and capture cycle time only after go-live, then compare it with the 30 percent target to see whether the benefit was achieved.", vi: "Bắt đầu dự án và chỉ ghi nhận thời gian xử lý sau go-live, rồi so với mục tiêu 30% để xem lợi ích đã đạt hay chưa." },
        { en: "Remove the cycle-time benefit from the plan because it cannot be verified, and keep only benefits that already have documented historical data.", vi: "Loại lợi ích về thời gian xử lý khỏi kế hoạch vì không thể kiểm chứng, và chỉ giữ các lợi ích đã có dữ liệu lịch sử được ghi nhận." },
        { en: "Agree with the benefits owner and operations how cycle time is measured, and record current performance as the baseline before changes begin.", vi: "Thống nhất với chủ sở hữu lợi ích và bộ phận vận hành cách đo thời gian xử lý, và ghi nhận hiệu suất hiện tại làm đường cơ sở trước khi thay đổi bắt đầu." }
      ],
      a: 3,
      exp: "Đáp án đúng: muốn chứng minh lợi ích phải có đường cơ sở (baseline) đo bằng cùng một phương pháp và được chủ sở hữu lợi ích đồng ý trước khi thay đổi diễn ra. Dùng số trung bình ngành của nhà cung cấp không phản ánh hoạt động thực tế của doanh nghiệp và có xung đột lợi ích. Đo sau go-live thì không còn dữ liệu 'trước' để so sánh. Loại bỏ lợi ích chỉ vì chưa đo được là né tránh việc cần làm, làm mất mục tiêu mà doanh nghiệp đã kỳ vọng."
    },
    {
      id: "B74", domain: "business", area: "integration", topic: "Đưa trợ lý AI vào dự án đang chạy",
      q: {
        en: "During a hybrid project for a European insurer, a team lead proposes adopting an AI coding assistant that vendors claim will cut development effort by 20 percent. The client contract restricts sharing source code with third parties. What should the project manager do FIRST?",
        vi: "Trong một dự án hybrid cho công ty bảo hiểm châu Âu, một trưởng nhóm đề xuất dùng trợ lý lập trình AI mà các nhà cung cấp tuyên bố có thể giảm 20% công sức phát triển. Hợp đồng với khách hàng hạn chế chia sẻ mã nguồn cho bên thứ ba. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Approve the tool immediately and bank the 20 percent saving in the schedule, because faster delivery supports the client's business objective.", vi: "Phê duyệt công cụ ngay và đưa mức tiết kiệm 20% vào tiến độ, vì giao hàng nhanh hơn phục vụ mục tiêu kinh doanh của khách hàng." },
        { en: "Prohibit all use of AI tools on the project to remove any chance of a contract breach, without first assessing what the tool actually offers the project.", vi: "Cấm mọi việc dùng công cụ AI trong dự án để loại bỏ khả năng vi phạm hợp đồng, mà không đánh giá trước công cụ thực sự mang lại gì cho dự án." },
        { en: "Assess the benefits, confidentiality exposure and contract constraints, then take the proposal through change control and governance.", vi: "Đánh giá lợi ích, mức độ lộ thông tin mật và các ràng buộc hợp đồng, rồi đưa đề xuất qua kiểm soát thay đổi và cơ chế quản trị." },
        { en: "Let developers trial the tool on personal accounts and review the results at the retrospective, so the evidence comes from real use of the tool.", vi: "Cho lập trình viên dùng thử bằng tài khoản cá nhân và xem kết quả ở retrospective, để có bằng chứng từ việc sử dụng thực tế công cụ." }
      ],
      a: 2,
      exp: "Đáp án đúng: công nghệ mới có thể đem lại lợi ích nhưng đi kèm ràng buộc hợp đồng và bảo mật, nên cần đánh giá lợi ích, rủi ro, chính sách rồi đưa qua kiểm soát thay đổi và quản trị để người có thẩm quyền quyết định. Phê duyệt ngay và tính sẵn mức tiết kiệm là bỏ qua phân tích và có thể vi phạm hợp đồng. Cấm hoàn toàn mà không đánh giá là phản ứng thái quá, bỏ lỡ giá trị tiềm năng. Dùng thử bằng tài khoản cá nhân có thể làm lộ mã nguồn của khách hàng ngay trong lúc thử."
    },
    {
      id: "B75", domain: "business", area: "stakeholder", topic: "Đánh giá mức sẵn sàng thay đổi theo nhà máy",
      q: {
        en: "A Philippine manufacturer is rolling out a new ERP system to three plants using a hybrid approach. A readiness assessment shows that plant B has low readiness: staff fear job losses and supervisors have not been trained. Go-live is in eight weeks. What is the BEST action?",
        vi: "Một nhà sản xuất ở Philippines triển khai hệ thống ERP mới cho ba nhà máy theo cách tiếp cận hybrid. Đánh giá mức sẵn sàng cho thấy nhà máy B sẵn sàng thấp: nhân viên lo mất việc và các giám sát viên chưa được đào tạo. Còn tám tuần là go-live. Hành động TỐT NHẤT là gì?"
      },
      opts: [
        { en: "Keep the same rollout and training for all three plants to ensure consistency, and handle plant B's concerns through the helpdesk after go-live has taken place.", vi: "Giữ nguyên cách triển khai và đào tạo cho cả ba nhà máy để nhất quán, và xử lý mối lo của nhà máy B qua helpdesk sau khi đã go-live." },
        { en: "Postpone the entire rollout for all plants until plant B reaches full readiness, informing the steering committee once the new date has been set.", vi: "Hoãn toàn bộ việc triển khai ở mọi nhà máy đến khi nhà máy B hoàn toàn sẵn sàng, và báo ban chỉ đạo sau khi đã ấn định ngày mới." },
        { en: "Ask the plant B general manager to replace the supervisors with staff from the other plants who are already comfortable with the new system.", vi: "Đề nghị tổng giám đốc nhà máy B thay các giám sát viên bằng nhân viên từ các nhà máy khác đã quen với hệ thống mới." },
        { en: "Tailor plant B's change plan with supervisor engagement, targeted training and clear job messages, then reassess readiness before go-live.", vi: "Điều chỉnh kế hoạch thay đổi cho nhà máy B với việc gắn kết giám sát viên, đào tạo mục tiêu và thông điệp rõ ràng về việc làm, rồi đánh giá lại mức sẵn sàng trước go-live." }
      ],
      a: 3,
      exp: "Đáp án đúng: kết quả đánh giá mức sẵn sàng là đầu vào để điều chỉnh kế hoạch quản lý thay đổi theo từng nhóm: gắn kết giám sát viên, đào tạo đúng nhu cầu, giải tỏa nỗi lo việc làm và đo lại trước go-live. Giữ nguyên kế hoạch cho nhất quán là bỏ qua dữ liệu vừa thu thập và để vấn đề nổ ra sau go-live. Hoãn toàn bộ chương trình, rồi mới báo ban chỉ đạo, là phản ứng quá mức và vượt thẩm quyền. Thay giám sát viên không giải quyết nguyên nhân kháng cự và làm tăng nỗi lo."
    },
    {
      id: "B76", domain: "business", area: "stakeholder", topic: "Tự động hóa và đại diện người lao động",
      q: {
        en: "A German auto-parts supplier plans to replace manual inspection with robotic inspection lines over the next year. Local labour law gives the works council co-determination rights over technology that affects jobs, and about 40 inspectors may see their roles change. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Một nhà cung cấp phụ tùng ô tô ở Đức dự định thay kiểm tra thủ công bằng các dây chuyền kiểm tra bằng robot trong năm tới. Luật lao động địa phương trao cho hội đồng lao động (works council) quyền đồng quyết định đối với công nghệ ảnh hưởng đến việc làm, và khoảng 40 nhân viên kiểm tra có thể thay đổi vai trò. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Announce the automation plan to employees only after the robotic lines are installed, so that early anxiety does not disrupt production.", vi: "Chỉ thông báo kế hoạch tự động hóa cho nhân viên sau khi các dây chuyền robot đã được lắp, để lo lắng sớm không làm gián đoạn sản xuất." },
        { en: "Classify the works council as a low-interest group and keep it informed through a quarterly newsletter after decisions are made.", vi: "Xếp hội đồng lao động vào nhóm ít quan tâm và thông tin cho họ qua bản tin hằng quý sau khi các quyết định đã được đưa ra." },
        { en: "Negotiate individually with the most vocal workers to secure their support and avoid having to deal with the council as a formal body.", vi: "Thương lượng riêng với những công nhân lên tiếng nhiều nhất để có sự ủng hộ và tránh phải làm việc với hội đồng như một tổ chức chính thức." },
        { en: "Consult the works council early on the timeline and the employment effects of the automation, as its legal co-determination rights require.", vi: "Tham vấn hội đồng lao động sớm về lịch trình và tác động việc làm của tự động hóa, đúng như quyền đồng quyết định theo luật của họ." },
        { en: "Work with HR and worker representatives to design reskilling and redeployment options for the roles affected by the new inspection lines.", vi: "Phối hợp với nhân sự và đại diện người lao động để thiết kế phương án đào tạo lại và điều chuyển cho các vị trí bị ảnh hưởng bởi dây chuyền kiểm tra mới." }
      ],
      a: [3, 4],
      exp: "Đáp án đúng là tham vấn hội đồng lao động sớm (nghĩa vụ pháp lý, đồng thời là gắn kết bên liên quan có quyền lực cao) và cùng nhân sự, đại diện người lao động xây dựng phương án đào tạo lại, điều chuyển cho vai trò bị ảnh hưởng. Phải chọn đủ cả HAI đáp án đúng mới được tính điểm. Chỉ thông báo sau khi lắp đặt vi phạm quyền được tham vấn và làm mất lòng tin. Xếp hội đồng vào nhóm ít quan tâm rồi chỉ gửi bản tin là đánh giá sai quyền lực và nghĩa vụ pháp lý. Thương lượng riêng để tránh hội đồng là vòng qua kênh chính thức, có thể vi phạm luật."
    },
    {
      id: "B77", domain: "business", area: "risk", topic: "Rủi ro từ dự thảo quy định chưa ban hành",
      q: {
        en: "A predictive project is building a battery-recycling plant in Poland. The government has published a draft regulation tightening emission limits, expected to be enacted in nine months, before the plant is commissioned. The current design meets today's limits only. What should the project manager do?",
        vi: "Một dự án predictive đang xây nhà máy tái chế pin ở Ba Lan. Chính phủ đã công bố dự thảo quy định siết giới hạn khí thải, dự kiến ban hành sau chín tháng, trước khi nhà máy được vận hành. Thiết kế hiện tại chỉ đáp ứng giới hạn hiện hành. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Log it as a risk, assess likelihood and impact, plan responses such as design margin, and assign an owner to track the legislative progress.", vi: "Ghi nhận như một rủi ro, đánh giá xác suất và tác động, lập phương án ứng phó như dự phòng thiết kế, và giao người chịu trách nhiệm theo dõi tiến trình lập pháp." },
        { en: "Take no action until the regulation is formally enacted, since a draft has no legal force and any early design change would be an unjustified cost.", vi: "Không làm gì cho đến khi quy định chính thức được ban hành, vì dự thảo chưa có hiệu lực pháp lý và mọi thay đổi thiết kế sớm là chi phí không có cơ sở." },
        { en: "Redesign the whole plant now to the strictest limits imaginable, so that no future regulatory amendment could ever affect the commissioning date.", vi: "Thiết kế lại toàn bộ nhà máy ngay theo giới hạn nghiêm ngặt nhất có thể hình dung, để không sửa đổi quy định nào sau này ảnh hưởng đến ngày vận hành." },
        { en: "Instruct the contractor by email to comply with the draft limits at its own cost and treat the matter as closed from the project's perspective.", vi: "Chỉ đạo nhà thầu qua email tuân thủ giới hạn trong dự thảo bằng chi phí của họ và coi vấn đề đã khép lại từ phía dự án." }
      ],
      a: 0,
      exp: "Đáp án đúng: thay đổi pháp lý sắp tới là rủi ro bên ngoài cần được nhận diện, phân tích, có chủ rủi ro, dấu hiệu theo dõi và phương án ứng phó (ví dụ chừa dự phòng thiết kế) trước khi thành sự cố. Chờ đến khi luật ban hành thì chi phí sửa đổi sẽ lớn hơn nhiều và có thể trễ mốc vận hành. Thiết kế lại theo mức khắc nghiệt nhất khi chưa phân tích là phản ứng thái quá, tốn kém. Ép nhà thầu tự chịu chi phí qua email bỏ qua điều khoản hợp đồng và quy trình kiểm soát thay đổi."
    },
    {
      id: "B78", domain: "business", area: "risk", topic: "Gián đoạn chuỗi cung ứng do địa chính trị",
      q: {
        en: "An electronics assembly project in Vietnam depends on a single supplier of a controller chip located in a region with rising geopolitical tension and talk of export restrictions. Delivery of the first batch is due in four months. How should the project manager respond?",
        vi: "Một dự án lắp ráp điện tử ở Việt Nam phụ thuộc vào một nhà cung cấp duy nhất chip điều khiển đặt tại khu vực có căng thẳng địa chính trị gia tăng và tin đồn hạn chế xuất khẩu. Lô đầu tiên cần giao sau bốn tháng. Quản lý dự án nên ứng phó thế nào?"
      },
      opts: [
        { en: "Accept the risk passively because geopolitical events are outside the project's control, and revisit it only if shipments actually stop.", vi: "Chấp nhận rủi ro một cách thụ động vì sự kiện địa chính trị ngoài tầm kiểm soát của dự án, và chỉ xem lại nếu lô hàng thực sự bị dừng." },
        { en: "Analyse exposure, then qualify a second supplier and agree a buffer-stock level, funded from the contingency reserve under the risk plan.", vi: "Phân tích mức độ phơi nhiễm, rồi thẩm định nhà cung cấp thứ hai và thống nhất mức tồn kho đệm, dùng dự phòng rủi ro theo kế hoạch rủi ro." },
        { en: "Purchase a year of chips at once from the current supplier using management reserve without approval, to remove any dependence on future deliveries.", vi: "Mua ngay lượng chip đủ dùng một năm từ nhà cung cấp hiện tại bằng dự phòng quản lý mà không xin phê duyệt, để không còn phụ thuộc vào các lần giao sau." },
        { en: "Switch the whole order to the cheapest available distributor at once so that the single-source exposure disappears before the next review.", vi: "Chuyển toàn bộ đơn hàng sang nhà phân phối rẻ nhất hiện có ngay để rủi ro nguồn cung đơn lẻ biến mất trước kỳ rà soát tới." }
      ],
      a: 1,
      exp: "Đáp án đúng: rủi ro chuỗi cung ứng cần được phân tích rồi ứng phó chủ động, ví dụ thẩm định nhà cung cấp thứ hai và giữ tồn kho đệm, chi từ dự phòng rủi ro đã được phê duyệt trong kế hoạch. Chấp nhận thụ động rồi chờ gián đoạn xảy ra thì quá muộn khi thời gian thay thế nhà cung cấp rất dài. Mua cả năm bằng dự phòng quản lý mà không phê duyệt vượt thẩm quyền và làm tồn kho, dòng tiền quá mức. Chuyển ngay sang nhà phân phối rẻ nhất mà chưa thẩm định tạo ra rủi ro chất lượng và hàng giả mới."
    },
    {
      id: "B79", domain: "business", area: "procurement", topic: "Giấy phép mã nguồn mở copyleft từ nhà cung cấp",
      q: {
        en: "During acceptance of a module delivered by a vendor for a Canadian retailer's proprietary platform, the team finds that it embeds an open-source library under a strong copyleft license. The license could force the retailer to disclose its own source code. What should the project manager do FIRST?",
        vi: "Khi nghiệm thu một module do nhà cung cấp giao cho nền tảng độc quyền của một nhà bán lẻ ở Canada, nhóm phát hiện module nhúng một thư viện mã nguồn mở theo giấy phép copyleft mạnh. Giấy phép này có thể buộc nhà bán lẻ phải công bố mã nguồn của chính mình. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Withhold acceptance, ask legal and procurement to review the license against the contract's IP clauses, and require the vendor to propose a remedy.", vi: "Giữ lại việc nghiệm thu, nhờ pháp chế và mua sắm rà soát giấy phép đối chiếu với điều khoản sở hữu trí tuệ của hợp đồng, và yêu cầu nhà cung cấp đề xuất biện pháp khắc phục." },
        { en: "Accept the module as delivered because the vendor is contractually responsible for its components, and note the license issue in the lessons learned.", vi: "Nghiệm thu module như đã giao vì nhà cung cấp chịu trách nhiệm theo hợp đồng về các thành phần của mình, và ghi vấn đề giấy phép vào bài học kinh nghiệm." },
        { en: "Have the internal team strip out the library and rewrite its functions quickly so the release date holds, and only then inform the vendor of what was changed.", vi: "Để nhóm nội bộ gỡ thư viện và viết lại các chức năng của nó thật nhanh để giữ ngày phát hành, và chỉ sau đó mới báo cho nhà cung cấp những gì đã thay đổi." },
        { en: "Publish the proprietary platform source code under the same license to comply immediately and avoid any claim from the library's authors.", vi: "Công bố mã nguồn nền tảng độc quyền theo cùng giấy phép để tuân thủ ngay và tránh mọi khiếu nại từ tác giả thư viện." }
      ],
      a: 0,
      exp: "Đáp án đúng: đây là vấn đề tuân thủ pháp lý và hợp đồng, nên cần giữ nghiệm thu, nhờ pháp chế và mua sắm rà soát giấy phép đối chiếu với điều khoản sở hữu trí tuệ, rồi yêu cầu nhà cung cấp khắc phục theo hợp đồng. Chấp nhận rồi chỉ ghi bài học là để rủi ro pháp lý đi vào sản phẩm. Tự gỡ và viết lại, báo sau, bỏ qua trách nhiệm của nhà cung cấp, phá quy trình kiểm soát thay đổi và gây trễ không cần thiết. Công khai mã nguồn là quyết định kinh doanh nghiêm trọng, không phải việc của quản lý dự án tự làm."
    },
    {
      id: "B80", domain: "business", area: "procurement", topic: "Thẩm định ESG nhà cung cấp phụ",
      q: {
        en: "A European retailer is buying packaging production for a new product line. A new law requires due diligence against forced labour across the supply chain, and the evaluation criteria include mandatory audit access to sub-suppliers. The lowest bidder refuses audit access to its sub-suppliers. What should the project manager do?",
        vi: "Một nhà bán lẻ châu Âu đang mua dịch vụ sản xuất bao bì cho dòng sản phẩm mới. Luật mới yêu cầu thẩm định chống lao động cưỡng bức trên toàn chuỗi cung ứng, và tiêu chí đánh giá có điều kiện bắt buộc về quyền kiểm toán các nhà cung cấp phụ. Nhà thầu giá thấp nhất từ chối cho kiểm toán nhà cung cấp phụ của mình. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Award to the lowest bidder and add a self-declaration clause to the contract, since price is the weighted criterion that the team agreed to.", vi: "Trao thầu cho nhà thầu giá thấp nhất và thêm điều khoản tự khai vào hợp đồng, vì giá là tiêu chí có trọng số mà nhóm đã thống nhất." },
        { en: "Treat the refusal as formally failing a mandatory criterion and continue evaluating only bidders who accept audit rights over their sub-suppliers.", vi: "Coi việc từ chối là chính thức không đạt tiêu chí bắt buộc và tiếp tục đánh giá chỉ những nhà thầu chấp nhận quyền kiểm toán nhà cung cấp phụ của họ." },
        { en: "Ask the sponsor to waive the audit requirement verbally for this bid so that the procurement timetable is not delayed by further evaluation.", vi: "Đề nghị nhà tài trợ miễn yêu cầu kiểm toán bằng lời cho gói thầu này để tiến độ mua sắm không bị chậm vì phải đánh giá thêm." },
        { en: "Negotiate a price reduction with the lowest bidder in exchange for dropping the audit requirement, and record the saving as a project benefit.", vi: "Thương lượng giảm giá với nhà thầu thấp nhất để đổi lấy việc bỏ yêu cầu kiểm toán, và ghi khoản tiết kiệm như một lợi ích của dự án." }
      ],
      a: 1,
      exp: "Đáp án đúng: tiêu chí bắt buộc do luật và chính sách mua sắm đặt ra là điều kiện đạt/không đạt, không đánh đổi bằng giá; nhà thầu từ chối kiểm toán bị loại khỏi vòng đánh giá. Trao thầu theo giá rồi chỉ thêm điều khoản tự khai làm yếu việc thẩm định mà luật yêu cầu. Xin miễn bằng lời không phải quyết định chính thức và không loại bỏ được nghĩa vụ pháp lý. Đổi giá lấy việc bỏ kiểm toán là thương lượng đánh đổi tuân thủ lấy tiền, gây rủi ro pháp lý và uy tín, không phải lợi ích thực của dự án."
    },
    {
      id: "B81", domain: "business", area: "quality", topic: "Điểm không phù hợp lớn khi kiểm toán chứng nhận",
      q: {
        en: "A team in Ireland is developing software for a medical device and must hold ISO 13485 certification to sell in its target markets. Two weeks before the planned launch, the external certification audit raises a major nonconformity: design verification records are incomplete for two modules. What is the BEST action for the project manager?",
        vi: "Một nhóm ở Ireland đang phát triển phần mềm cho thiết bị y tế và phải có chứng nhận ISO 13485 để bán ở các thị trường mục tiêu. Hai tuần trước ngày ra mắt dự kiến, cuộc kiểm toán chứng nhận bên ngoài nêu một điểm không phù hợp lớn: hồ sơ kiểm tra thiết kế (design verification) của hai module chưa đầy đủ. Hành động TỐT NHẤT của quản lý dự án là gì?"
      },
      opts: [
        { en: "Back-fill the missing verification records from memory so the files look complete, then ask the auditor to close the finding before the launch.", vi: "Điền bổ sung hồ sơ kiểm tra còn thiếu theo trí nhớ để hồ sơ trông đầy đủ, rồi đề nghị kiểm toán viên đóng phát hiện trước ngày ra mắt." },
        { en: "Launch on the planned date as a limited release and continue to collect the records while the corrective action is considered by the team.", vi: "Ra mắt đúng ngày dưới dạng phát hành giới hạn và tiếp tục thu thập hồ sơ trong khi nhóm cân nhắc hành động khắc phục." },
        { en: "Run a root cause analysis, agree a corrective action plan with the certification body, and re-plan the launch around verified closure.", vi: "Phân tích nguyên nhân gốc, thống nhất kế hoạch hành động khắc phục với tổ chức chứng nhận, và lập lại kế hoạch ra mắt dựa trên việc đóng phát hiện đã được xác minh." },
        { en: "Ask the certification body to downgrade the finding to a minor one, citing the commercial importance of the launch date and the cost of delay.", vi: "Đề nghị tổ chức chứng nhận hạ phát hiện xuống mức nhỏ, viện dẫn tầm quan trọng thương mại của ngày ra mắt và chi phí của sự chậm trễ." }
      ],
      a: 2,
      exp: "Đáp án đúng: với điểm không phù hợp lớn, cần phân tích nguyên nhân gốc, thống nhất hành động khắc phục với tổ chức chứng nhận và điều chỉnh kế hoạch ra mắt theo thời điểm đóng phát hiện được xác minh. Điền hồ sơ theo trí nhớ là giả mạo hồ sơ, vi phạm đạo đức nghề nghiệp và quy định. Ra mắt khi chưa đạt chứng nhận bắt buộc vi phạm điều kiện lưu hành sản phẩm. Gây áp lực để hạ mức phát hiện vì lý do thương mại làm tổn hại tính độc lập của kiểm toán và không giải quyết vấn đề thật."
    },
    {
      id: "B82", domain: "business", area: "quality", topic: "Bằng chứng tuân thủ trong agile ở ngành được quản lý",
      q: {
        en: "A Scrum team is building a payment app for a Singapore fintech that is licensed and audited by its regulator. Auditors require traceability from requirements to tests and approvals, and developers complain that the documentation slows them down. What should the project manager do?",
        vi: "Một nhóm Scrum đang xây ứng dụng thanh toán cho một công ty fintech ở Singapore được cơ quan quản lý cấp phép và kiểm toán. Kiểm toán viên yêu cầu truy vết từ yêu cầu đến kiểm thử và phê duyệt, và các lập trình viên phàn nàn tài liệu làm chậm họ. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Defer compliance documentation to a single hardening phase before release, so that sprints remain focused on working software throughout the project.", vi: "Dời tài liệu tuân thủ sang một giai đoạn củng cố duy nhất trước khi phát hành, để các sprint luôn tập trung vào phần mềm chạy được trong suốt dự án." },
        { en: "Abandon the iterative approach and switch to a fully sequential lifecycle, because only that approach can satisfy a regulator's audit expectations.", vi: "Bỏ cách tiếp cận lặp và chuyển sang vòng đời hoàn toàn tuần tự, vì chỉ cách đó mới đáp ứng được kỳ vọng kiểm toán của cơ quan quản lý." },
        { en: "Ask a separate compliance team to write the traceability records after each release, which leaves the developers free to focus on features.", vi: "Nhờ một nhóm tuân thủ riêng viết hồ sơ truy vết sau mỗi lần phát hành, giúp lập trình viên rảnh tay tập trung vào tính năng." },
        { en: "Add the required traceability, test records and approvals to the Definition of Done, and automate evidence capture in the pipeline.", vi: "Đưa truy vết, hồ sơ kiểm thử và phê duyệt bắt buộc vào Definition of Done, và tự động hóa việc thu thập bằng chứng trong pipeline." }
      ],
      a: 3,
      exp: "Đáp án đúng: trong môi trường được quản lý, agile vẫn dùng được nếu bằng chứng tuân thủ được tích hợp ngay vào Definition of Done của từng increment và tự động hóa thu thập bằng chứng để giảm gánh nặng thủ công. Dồn tài liệu về một giai đoạn cuối tạo ra khoảng trống bằng chứng và rủi ro phát hiện muộn. Chuyển hẳn sang tuần tự là phản ứng thái quá, vì agile có thể được điều chỉnh (tailoring). Viết hồ sơ sau mỗi bản phát hành bởi nhóm khác khiến hồ sơ không phản ánh đúng công việc thực tế."
    },
    {
      id: "B83", domain: "process", area: "cost", topic: "Tính ROI của dự án kho lạnh",
      q: {
        en: "A farming cooperative in Brazil is evaluating a cold-storage project. It requires an investment of USD 400,000 and is expected to produce benefits of USD 180,000 per year for three years, with operating costs of USD 30,000 per year. Ignoring the time value of money, what is the three-year ROI?",
        vi: "Một hợp tác xã nông nghiệp ở Brazil đang đánh giá dự án kho lạnh. Dự án cần đầu tư 400.000 USD và dự kiến mang lại lợi ích 180.000 USD mỗi năm trong ba năm, với chi phí vận hành 30.000 USD mỗi năm. Bỏ qua giá trị thời gian của tiền, ROI ba năm là bao nhiêu?"
      },
      opts: [
        { en: "35 percent, because total benefits of 540,000 less the 400,000 investment, divided by 400,000, give the return.", vi: "35%, vì tổng lợi ích 540.000 trừ khoản đầu tư 400.000, chia cho 400.000, cho ra tỷ suất sinh lời." },
        { en: "37.5 percent, because the net annual benefit of 150,000 divided by the 400,000 investment gives the return.", vi: "37,5%, vì lợi ích ròng hằng năm 150.000 chia cho khoản đầu tư 400.000 cho ra tỷ suất sinh lời." },
        { en: "12.5 percent, because net benefits of 450,000 less the 400,000 investment, divided by 400,000, give the return.", vi: "12,5%, vì lợi ích ròng 450.000 trừ khoản đầu tư 400.000, chia cho 400.000, cho ra tỷ suất sinh lời." },
        { en: "112.5 percent, because net benefits of 450,000 over the three years divided by the 400,000 invested give the return on it.", vi: "112,5%, vì lợi ích ròng 450.000 trong ba năm chia cho 400.000 đã đầu tư cho ra tỷ suất sinh lời." }
      ],
      a: 2,
      exp: "Đáp án đúng: lợi ích ròng mỗi năm là 180.000 trừ 30.000 vận hành bằng 150.000; ba năm được 450.000. ROI = (lợi ích ròng - vốn đầu tư) / vốn đầu tư = (450.000 - 400.000) / 400.000 = 12,5%. Đáp án 35% dùng tổng lợi ích 540.000 mà quên trừ chi phí vận hành. Đáp án 37,5% chỉ tính một năm và không trừ vốn đầu tư. Đáp án 112,5% chia lợi ích ròng cho vốn nhưng quên trừ vốn đầu tư (đó là tỷ lệ lợi ích/chi phí, không phải ROI)."
    },
    {
      id: "B84", domain: "process", area: "cost", topic: "Điểm hòa vốn khi đối thủ giảm giá",
      q: {
        en: "A company is investing USD 900,000 in a project to launch a consumer device in India, with a unit contribution margin of USD 30, giving a break-even volume of 30,000 units. A competitor then cuts its prices, and to hold market share the company must lower its price so that the contribution margin falls to USD 25. What is the new break-even volume?",
        vi: "Một công ty đầu tư 900.000 USD vào dự án ra mắt thiết bị tiêu dùng ở Ấn Độ, với biên đóng góp mỗi đơn vị là 30 USD, cho điểm hòa vốn 30.000 đơn vị. Sau đó đối thủ giảm giá, và để giữ thị phần công ty phải hạ giá khiến biên đóng góp giảm còn 25 USD. Điểm hòa vốn mới là bao nhiêu?"
      },
      opts: [
        { en: "36,000 units, because the 900,000 investment divided by the new margin of 25 per unit gives the new break-even volume.", vi: "36.000 đơn vị, vì khoản đầu tư 900.000 chia cho biên mới 25 mỗi đơn vị cho ra khối lượng hòa vốn mới." },
        { en: "30,000 units, because the investment is fixed and the break-even volume does not change when the price changes.", vi: "30.000 đơn vị, vì khoản đầu tư là cố định nên khối lượng hòa vốn không đổi khi giá thay đổi." },
        { en: "35,000 units, because the margin falls by about 17 percent, so the earlier volume simply rises by that percentage.", vi: "35.000 đơn vị, vì biên giảm khoảng 17% nên khối lượng trước đó chỉ cần tăng đúng tỷ lệ đó." },
        { en: "180,000 units, because the 900,000 investment divided by the 5 reduction in unit margin gives the break-even volume.", vi: "180.000 đơn vị, vì khoản đầu tư 900.000 chia cho mức giảm 5 của biên mỗi đơn vị cho ra khối lượng hòa vốn." }
      ],
      a: 0,
      exp: "Đáp án đúng: điểm hòa vốn = chi phí cố định / biên đóng góp mỗi đơn vị = 900.000 / 25 = 36.000 đơn vị, tăng 6.000 đơn vị so với ban đầu nên phải xem lại kỳ vọng lợi ích và business case. Giữ nguyên 30.000 là quên rằng biên thay đổi thì khối lượng hòa vốn thay đổi. 35.000 cộng thẳng tỷ lệ giảm biên vào khối lượng, trong khi quan hệ là nghịch đảo (30/25 = 1,2). 180.000 chia vốn cho mức giảm biên, là nhầm công thức."
    },
    {
      id: "B85", domain: "business", area: "scope", topic: "Hóa đơn điện tử bắt buộc và backlog đã đầy",
      q: {
        en: "A product team at an ERP software vendor in Vietnam works in two-week sprints. The tax authority announces a mandatory new e-invoice format that customers must use in five months, and the backlog is already full of planned features. Which TWO actions should the project manager take? (Choose TWO.)",
        vi: "Một nhóm sản phẩm tại nhà cung cấp phần mềm ERP ở Việt Nam làm việc theo sprint hai tuần. Cơ quan thuế thông báo định dạng hóa đơn điện tử mới bắt buộc khách hàng phải dùng sau năm tháng, trong khi backlog đã đầy các tính năng đã hoạch định. Quản lý dự án nên thực hiện HAI hành động nào? (Chọn HAI.)"
      },
      opts: [
        { en: "Analyse the regulation with legal and compliance specialists to define mandatory requirements and add them to the backlog by enforcement date.", vi: "Phân tích quy định cùng chuyên gia pháp lý và tuân thủ để xác định các yêu cầu bắt buộc và đưa vào backlog theo ngày bắt đầu thực thi." },
        { en: "Ask the tax authority to postpone the enforcement date until the team has completed the currently planned release and its remaining planned features.", vi: "Đề nghị cơ quan thuế lùi ngày thực thi đến khi nhóm hoàn thành bản phát hành hiện đang hoạch định và các tính năng còn lại của nó." },
        { en: "Assign a separate hidden team to build the compliance work outside the backlog so that the current sprint commitments are not disturbed at all.", vi: "Giao cho một nhóm riêng làm ngầm phần việc tuân thủ ngoài backlog để các cam kết sprint hiện tại không bị ảnh hưởng chút nào." },
        { en: "Work with the product owner and stakeholders to re-prioritise, deferring lower-value items to make room for the mandatory compliance work.", vi: "Làm việc với product owner và các bên liên quan để sắp xếp lại ưu tiên, hoãn các hạng mục giá trị thấp hơn để nhường chỗ cho công việc tuân thủ bắt buộc." },
        { en: "Postpone any compliance analysis until the final month, because the enforcement date is still five months away and the details may change.", vi: "Hoãn mọi phân tích tuân thủ đến tháng cuối, vì ngày thực thi còn năm tháng nữa và các chi tiết có thể thay đổi." }
      ],
      a: [0, 3],
      exp: "Đáp án đúng là phân tích quy định cùng chuyên gia để biến thành yêu cầu bắt buộc trong backlog, và cùng product owner, bên liên quan sắp xếp lại ưu tiên, hoãn hạng mục giá trị thấp để dành chỗ cho phần tuân thủ có hạn chót cố định. Phải chọn đủ cả HAI đáp án đúng mới được tính điểm. Đề nghị cơ quan thuế lùi hạn là đẩy trách nhiệm cho bên ngoài và không khả thi. Làm ngầm ngoài backlog phá tính minh bạch và quản trị của agile. Hoãn phân tích đến tháng cuối khiến không còn thời gian xử lý khi có khối lượng lớn hoặc điểm chưa rõ."
    },
    {
      id: "B86", domain: "business", area: "schedule", topic: "Cửa sổ thị trường theo mùa Tết",
      q: {
        en: "A predictive project is building an e-commerce site for Tet gift sales in Vietnam, which must go live two weeks before the holiday. The schedule now shows a ten-day overrun on the critical path, and missing the season would remove most of the planned annual revenue. What should the project manager do?",
        vi: "Một dự án predictive đang xây trang thương mại điện tử bán quà Tết ở Việt Nam, phải go-live trước kỳ nghỉ hai tuần. Tiến độ hiện cho thấy đường găng trễ mười ngày, và nếu lỡ mùa vụ thì sẽ mất phần lớn doanh thu năm theo kế hoạch. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Move the launch to the week after Tet, since a quality product matters more than the seasonal timing assumed in the business case.", vi: "Dời ngày ra mắt sang tuần sau Tết, vì chất lượng sản phẩm quan trọng hơn thời điểm mùa vụ được giả định trong business case." },
        { en: "Shorten the testing phase quietly to recover the ten days, and report the schedule as on track to the steering committee until launch.", vi: "Lặng lẽ rút ngắn giai đoạn kiểm thử để lấy lại mười ngày, và báo cáo tiến độ vẫn đúng kế hoạch cho ban chỉ đạo cho đến khi ra mắt." },
        { en: "Ask the team to work seven days a week until launch, because overtime is the quickest and cheapest way to recover critical path delay.", vi: "Yêu cầu nhóm làm việc bảy ngày một tuần đến khi ra mắt, vì tăng ca là cách nhanh nhất và rẻ nhất để bù trễ trên đường găng." },
        { en: "Evaluate crashing, fast tracking and a reduced launch scope against their cost and risk, then take the preferred option to the sponsor.", vi: "Đánh giá việc bổ sung nguồn lực (crashing), làm song song (fast tracking) và thu hẹp phạm vi ra mắt so với chi phí và rủi ro của chúng, rồi đưa phương án được ưu tiên lên nhà tài trợ." }
      ],
      a: 3,
      exp: "Đáp án đúng: khi cửa sổ thị trường cố định, phải phân tích các kỹ thuật nén tiến độ (crashing, fast tracking) và cả việc thu hẹp phạm vi tối thiểu có thể ra mắt, đánh đổi với chi phí, rủi ro rồi xin nhà tài trợ phê duyệt qua kiểm soát thay đổi. Dời sang sau Tết bỏ qua giả định lõi của business case mà chưa cân nhắc phương án nào. Lặng lẽ cắt kiểm thử và báo cáo sai tiến độ vi phạm tính trung thực và làm rủi ro chất lượng. Tăng ca bảy ngày một tuần gây kiệt sức, lỗi và chưa phân tích hiệu quả."
    },
    {
      id: "B87", domain: "business", area: "resource", topic: "Văn hóa phân cấp và chuyển đổi sang Scrum",
      q: {
        en: "The IT unit of a Japanese manufacturer has adopted Scrum, but team members still wait for their managers to approve every decision and managers keep assigning individual tasks. Sprint outcomes are poor. Which action BEST addresses the cultural root cause?",
        vi: "Bộ phận CNTT của một nhà sản xuất Nhật Bản đã áp dụng Scrum, nhưng các thành viên vẫn chờ quản lý duyệt mọi quyết định và quản lý vẫn giao việc cho từng cá nhân. Kết quả sprint kém. Hành động nào giải quyết TỐT NHẤT nguyên nhân gốc về văn hóa?"
      },
      opts: [
        { en: "Issue a company memo declaring the teams self-organising from next sprint, so that managers stop assigning tasks and team members take every decision.", vi: "Ban hành thông báo toàn công ty tuyên bố các nhóm tự tổ chức từ sprint tới, để quản lý ngừng giao việc và thành viên tự đưa ra mọi quyết định." },
        { en: "Agree decision rights with senior management, coach managers in a supportive role and let teams pull work and decide within clear boundaries.", vi: "Thống nhất quyền ra quyết định với lãnh đạo cấp cao, hướng dẫn quản lý chuyển sang vai trò hỗ trợ và để nhóm tự kéo việc và quyết định trong ranh giới rõ ràng." },
        { en: "Replace the team members who keep waiting for approvals with people from other regions who are already used to independent decision-making.", vi: "Thay các thành viên cứ chờ phê duyệt bằng những người từ vùng khác vốn quen ra quyết định độc lập." },
        { en: "Keep manager-assigned tasks and approvals but rename the events to Scrum terms, so that the culture can change gradually without any disruption.", vi: "Giữ nguyên việc quản lý giao việc và phê duyệt nhưng đổi tên các sự kiện theo thuật ngữ Scrum, để văn hóa thay đổi dần dần mà không gây xáo trộn." }
      ],
      a: 1,
      exp: "Đáp án đúng: văn hóa tổ chức quyết định cách nhóm vận hành, nên cần làm rõ quyền ra quyết định với lãnh đạo, hướng dẫn quản lý sang vai trò hỗ trợ và để nhóm từ từ tự tổ chức trong ranh giới rõ ràng. Một thông báo hành chính tuyên bố tự tổ chức không thay đổi thói quen và kỳ vọng thực tế. Thay người đổ lỗi cho cá nhân trong khi nguyên nhân là hệ thống và văn hóa. Chỉ đổi tên sự kiện mà giữ nguyên cách điều hành là áp dụng hình thức (cargo cult), không thay đổi được kết quả."
    },
    {
      id: "B88", domain: "business", area: "resource", topic: "Cấu trúc tổ chức theo dự án (projectized)",
      q: {
        en: "A shipbuilding company in South Korea runs large one-off vessel projects that each last several years. Executives want project managers to have the highest authority over budget and resources, with team members assigned full time to the project. Which organisational structure matches this need BEST?",
        vi: "Một công ty đóng tàu ở Hàn Quốc thực hiện các dự án đóng tàu lớn, đơn chiếc, mỗi dự án kéo dài nhiều năm. Ban lãnh đạo muốn quản lý dự án có thẩm quyền cao nhất về ngân sách và nguồn lực, với thành viên nhóm được phân công toàn thời gian cho dự án. Cấu trúc tổ chức nào phù hợp NHẤT với nhu cầu này?"
      },
      opts: [
        { en: "Functional, because staff stay in specialist departments where their technical standards are maintained and the functional manager controls the budget.", vi: "Chức năng, vì nhân sự ở lại các phòng chuyên môn nơi duy trì chuẩn kỹ thuật và người quản lý chức năng kiểm soát ngân sách." },
        { en: "Projectized, because team members work full time under the project manager, who holds high authority over the budget and the resources.", vi: "Theo dự án (projectized), vì thành viên nhóm làm việc toàn thời gian dưới quyền quản lý dự án, người nắm thẩm quyền cao về ngân sách và nguồn lực." },
        { en: "Weak matrix, because the project manager mainly coordinates work across departments while functional managers keep control of resources and the budget.", vi: "Ma trận yếu, vì quản lý dự án chủ yếu điều phối công việc giữa các phòng ban trong khi quản lý chức năng giữ quyền kiểm soát nguồn lực và ngân sách." },
        { en: "Balanced matrix, because authority is shared equally and team members move between projects as demand and funding change from month to month.", vi: "Ma trận cân bằng, vì thẩm quyền được chia đều và thành viên chuyển giữa các dự án khi nhu cầu và nguồn vốn thay đổi từng tháng." }
      ],
      a: 1,
      exp: "Đáp án đúng: trong tổ chức theo dự án (projectized), quản lý dự án có thẩm quyền cao đến gần như toàn quyền, nguồn lực sẵn có cho dự án ở mức cao và thành viên thường làm toàn thời gian, phù hợp dự án lớn, dài hạn. Cấu trúc chức năng trao quyền kiểm soát cho quản lý chức năng và quản lý dự án có rất ít thẩm quyền. Ma trận yếu giống chức năng hơn, quản lý dự án chủ yếu đóng vai trò điều phối. Ma trận cân bằng chia sẻ quyền lực nên không đạt mức thẩm quyền cao nhất mà ban lãnh đạo mong muốn."
    },
    {
      id: "B89", domain: "business", area: "communications", topic: "Thông báo vi phạm dữ liệu theo luật",
      q: {
        en: "During UAT of a customer portal for a Singapore insurer, a hybrid team discovers that a misconfigured test environment exposed real customer records to an outside party for three days. Privacy law requires the organisation to notify the regulator within 72 hours of becoming aware of such a breach. What should the project manager do FIRST?",
        vi: "Trong UAT của cổng khách hàng cho một công ty bảo hiểm ở Singapore, nhóm hybrid phát hiện môi trường kiểm thử cấu hình sai đã để lộ hồ sơ khách hàng thật cho một bên bên ngoài trong ba ngày. Luật bảo vệ dữ liệu yêu cầu tổ chức báo cho cơ quan quản lý trong vòng 72 giờ kể từ khi biết về vi phạm như vậy. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Notify the affected customers directly by email from the project mailbox today, explaining what happened, to show transparency before the regulator hears of it.", vi: "Thông báo trực tiếp cho khách hàng bị ảnh hưởng qua email từ hộp thư dự án ngay hôm nay, giải thích sự việc, để thể hiện minh bạch trước khi cơ quan quản lý biết." },
        { en: "Wait until the UAT cycle finishes and include the exposure in the closing report, so the testing schedule is not disrupted by an incident review.", vi: "Chờ đến khi chu kỳ UAT kết thúc và đưa việc để lộ dữ liệu vào báo cáo đóng, để tiến độ kiểm thử không bị gián đoạn bởi việc rà soát sự cố." },
        { en: "Post a short warning in the project team channel and ask testers to delete the exposed data, then report the matter at the weekly status meeting.", vi: "Đăng cảnh báo ngắn trong kênh nhóm dự án và yêu cầu người kiểm thử xóa dữ liệu bị lộ, rồi báo cáo vấn đề ở buổi họp tình hình hằng tuần." },
        { en: "Escalate at once to the sponsor and the privacy, security and legal teams under the incident plan so notification duties are assessed and met on time.", vi: "Báo cáo ngay lên nhà tài trợ và các nhóm bảo mật, quyền riêng tư, pháp chế theo kế hoạch ứng phó sự cố để nghĩa vụ thông báo được đánh giá và thực hiện đúng hạn." }
      ],
      a: 3,
      exp: "Đáp án đúng: vi phạm dữ liệu có thời hạn thông báo theo luật, nên phải báo ngay cho nhà tài trợ và các nhóm bảo mật, quyền riêng tư, pháp chế theo kế hoạch ứng phó sự cố để họ đánh giá và thông báo qua đúng kênh và đúng nội dung. Tự gửi email cho khách hàng từ hộp thư dự án là phát ngôn chưa được duyệt, có thể sai nội dung và thứ tự thông báo. Chờ đến báo cáo đóng làm lỡ hạn 72 giờ. Chỉ cảnh báo trong kênh nhóm rồi tự xóa dữ liệu có thể phá hủy bằng chứng và không kích hoạt quy trình pháp lý."
    },
    {
      id: "B90", domain: "process", area: "integration", topic: "Thành công dự án và thành công sản phẩm",
      q: {
        en: "A bank delivered a new loan-processing system on time and within budget, and the project was closed with a signed acceptance. Six months later, only 30 percent of loan officers use it and the targeted reduction in processing time has not appeared. Which action would MOST likely have connected project delivery to the business value the bank wanted?",
        vi: "Một ngân hàng triển khai hệ thống xử lý khoản vay mới đúng hạn, trong ngân sách và dự án được đóng với biên bản nghiệm thu đã ký. Sáu tháng sau, chỉ 30 phần trăm cán bộ tín dụng sử dụng hệ thống và mục tiêu giảm thời gian xử lý chưa xuất hiện. Hành động nào nhiều khả năng nhất đã gắn việc giao dự án với giá trị kinh doanh mà ngân hàng mong muốn?"
      },
      opts: [
        { en: "Defined the success criteria only as scope, schedule and budget, since those are the measures the project manager can control directly.", vi: "Chỉ xác định tiêu chí thành công là phạm vi, tiến độ và ngân sách, vì đó là những thước đo quản lý dự án kiểm soát trực tiếp được." },
        { en: "Delayed formal closure until the sponsor personally confirmed that all test cases had passed, whether or not users adopted the system.", vi: "Trì hoãn đóng dự án chính thức cho đến khi nhà tài trợ đích thân xác nhận mọi ca kiểm thử đã đạt, dù người dùng có áp dụng hệ thống hay không." },
        { en: "Agreed adoption and processing-time targets with the sponsor in a formal benefits plan and tracked them through transition into operations.", vi: "Thống nhất với nhà tài trợ các mục tiêu về mức độ sử dụng và thời gian xử lý trong kế hoạch lợi ích chính thức, rồi theo dõi chúng qua giai đoạn chuyển giao sang vận hành." },
        { en: "Left benefit measurement to the operations department after closure, with no defined handover of the targets or their owners.", vi: "Giao việc đo lường lợi ích cho bộ phận vận hành sau khi đóng dự án, không xác định việc bàn giao các mục tiêu hay người chịu trách nhiệm." }
      ],
      a: 2,
      exp: "Đáp án đúng: thành công của dự án (đúng phạm vi, tiến độ, ngân sách) khác với thành công của sản phẩm và giá trị kinh doanh. Muốn gắn hai thứ này, quản lý dự án cần cùng nhà tài trợ định nghĩa các thước đo lợi ích như mức sử dụng và thời gian xử lý trong kế hoạch quản lý lợi ích, rồi duy trì việc theo dõi qua bàn giao sang vận hành. Chỉ dùng phạm vi, tiến độ, ngân sách bỏ qua giá trị mà tổ chức thực sự muốn. Kéo dài việc đóng dự án vì kết quả kiểm thử không giải quyết vấn đề áp dụng. Giao hết việc đo lợi ích cho vận hành mà không bàn giao mục tiêu và người chịu trách nhiệm khiến lợi ích không ai sở hữu."
    },
    {
      id: "B91", domain: "process", area: "integration", topic: "Tiêu chí dừng dự án khi business case suy giảm",
      q: {
        en: "A company is halfway through a three-year plant-automation project. A competitor's cheaper technology has cut the expected annual savings by two-thirds, and the business case's NPV is now clearly negative. The team is performing well against schedule and budget. What should the project manager do FIRST?",
        vi: "Một công ty đang thực hiện được nửa dự án tự động hóa nhà máy kéo dài ba năm. Công nghệ rẻ hơn của đối thủ làm khoản tiết kiệm hằng năm dự kiến giảm hai phần ba và NPV của business case nay âm rõ rệt. Nhóm vẫn đạt tốt về tiến độ và ngân sách. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Update the benefits and cost forecast, then take it to the sponsor and steering committee so they can decide whether to continue, change or stop.", vi: "Cập nhật dự báo lợi ích và chi phí, rồi đưa lên nhà tài trợ và ban chỉ đạo để họ quyết định tiếp tục, điều chỉnh hay dừng dự án." },
        { en: "Continue to the end of the current phase because spent money cannot be recovered and stopping now would waste the investment so far.", vi: "Tiếp tục đến hết giai đoạn hiện tại vì tiền đã chi không thu hồi được và dừng lúc này sẽ lãng phí khoản đầu tư đến nay." },
        { en: "Trim the scope to the cheapest deliverables so the project stays on budget, and raise the weakened savings forecast later, at project closure, once results are final.", vi: "Cắt phạm vi xuống các sản phẩm rẻ nhất để dự án vẫn trong ngân sách, và nêu dự báo tiết kiệm đã suy yếu sau, khi đóng dự án, lúc kết quả đã chốt." },
        { en: "Stop work and cancel supplier orders immediately, since the negative NPV means the project is no longer viable under the original case.", vi: "Dừng công việc và hủy ngay các đơn hàng nhà cung cấp, vì NPV âm nghĩa là dự án không còn khả thi theo business case ban đầu." }
      ],
      a: 0,
      exp: "Đáp án đúng: khi giả định của business case thay đổi lớn, quản lý dự án phải cập nhật số liệu và trình lên cơ quan có thẩm quyền (nhà tài trợ, ban chỉ đạo) để họ quyết định tiếp tục, điều chỉnh hay chấm dứt. Tiếp tục chỉ vì tiền đã chi là rơi vào cái bẫy chi phí chìm (sunk cost). Cắt phạm vi rồi giấu dự báo lợi ích đến lúc đóng dự án là thiếu minh bạch và trái đạo đức nghề nghiệp. Tự dừng dự án và hủy đơn hàng là vượt thẩm quyền: quyết định chấm dứt thuộc về ban quản trị sau khi có phân tích."
    },
    {
      id: "B92", domain: "process", area: "integration", topic: "Nội dung kế hoạch quản lý lợi ích",
      q: {
        en: "A program manager is drafting the benefits management plan for a customer-portal project meant to reduce call-center volume. Which content would make the plan MOST useful for actually realising the benefits?",
        vi: "Một quản lý chương trình đang soạn kế hoạch quản lý lợi ích cho dự án cổng khách hàng nhằm giảm lượng cuộc gọi vào tổng đài. Nội dung nào làm kế hoạch hữu ích NHẤT cho việc hiện thực hóa lợi ích?"
      },
      opts: [
        { en: "A list of project deliverables with their completion dates, because benefits are achieved once all deliverables are accepted by the customer.", vi: "Danh sách sản phẩm bàn giao kèm ngày hoàn thành, vì lợi ích đạt được ngay khi khách hàng nghiệm thu mọi sản phẩm." },
        { en: "The project budget broken down by work package, since cost control is what decides whether the intended benefits are delivered.", vi: "Ngân sách dự án chia theo gói công việc, vì kiểm soát chi phí quyết định việc lợi ích dự kiến có đạt hay không." },
        { en: "The risk register with probability and impact scores, because any benefit is endangered only by risks identified during the project.", vi: "Sổ đăng ký rủi ro kèm điểm xác suất và tác động, vì lợi ích chỉ bị đe dọa bởi các rủi ro đã nhận diện trong dự án." },
        { en: "Each target benefit with its owner, measure, baseline, target value, timeframe and the assumptions and risks behind it, reviewed after handover.", vi: "Mỗi lợi ích mục tiêu kèm người sở hữu, thước đo, mức nền, giá trị mục tiêu, khung thời gian cùng các giả định và rủi ro đi kèm, được rà soát sau bàn giao." }
      ],
      a: 3,
      exp: "Đáp án đúng: kế hoạch quản lý lợi ích (benefits management plan) cần nêu từng lợi ích mục tiêu, người sở hữu, cách đo, mức nền, giá trị mục tiêu, thời hạn, giả định và rủi ro, đồng thời quy định việc rà soát sau khi bàn giao vì lợi ích thường xuất hiện sau dự án. Danh sách sản phẩm bàn giao chỉ mô tả đầu ra, không chứng minh có giá trị. Ngân sách theo gói công việc thuộc kế hoạch chi phí, không phải công cụ thực hiện lợi ích. Sổ rủi ro là tài liệu cần thiết nhưng chỉ là một phần, và lợi ích còn bị đe dọa bởi việc thiếu người sở hữu hay thiếu đo lường."
    },
    {
      id: "B93", domain: "process", area: "integration", topic: "Đầu ra và kết quả trong agile",
      q: {
        en: "A Scrum team's velocity has risen for six sprints and stakeholders praise the number of features released. However, the product's customer-retention target has not moved. Which approach would BEST align the team's work with the value the organisation wants?",
        vi: "Velocity của một nhóm Scrum tăng liên tục sáu sprint và các bên liên quan khen số lượng tính năng được phát hành. Tuy nhiên mục tiêu giữ chân khách hàng của sản phẩm vẫn không nhúc nhích. Cách tiếp cận nào gắn công việc của nhóm với giá trị tổ chức mong muốn TỐT NHẤT?"
      },
      opts: [
        { en: "Raise the velocity target further, because delivering more story points each sprint will eventually lift customer retention as a side effect.", vi: "Nâng mục tiêu velocity cao hơn, vì giao nhiều story point hơn mỗi sprint rồi cũng sẽ nâng mức giữ chân khách hàng như một hiệu ứng phụ." },
        { en: "Link backlog items to outcome measures such as customer retention, and use the results at each sprint review to reorder the backlog.", vi: "Gắn các hạng mục backlog với thước đo kết quả như mức giữ chân khách hàng, và dùng kết quả tại mỗi sprint review để sắp xếp lại backlog." },
        { en: "Report the number of features released each sprint to stakeholders, since outputs are the only results that the team directly controls.", vi: "Báo cáo số tính năng phát hành mỗi sprint cho các bên liên quan, vì đầu ra là kết quả duy nhất nhóm kiểm soát trực tiếp." },
        { en: "Wait until year-end to measure retention, then plan a single large release that corrects whatever the metrics show at that time.", vi: "Chờ đến cuối năm mới đo mức giữ chân, rồi lên kế hoạch một bản phát hành lớn để sửa những gì số liệu cho thấy lúc đó." }
      ],
      a: 1,
      exp: "Đáp án đúng: agile đo giá trị bằng kết quả (outcome), không chỉ đầu ra (output). Gắn hạng mục backlog với thước đo như giữ chân khách hàng và dùng dữ liệu tại sprint review để sắp xếp lại ưu tiên giúp nhóm học và điều chỉnh liên tục. Tăng velocity chỉ làm tăng khối lượng đầu ra, không bảo đảm giá trị. Chỉ báo cáo số tính năng bỏ qua câu hỏi sản phẩm có đạt mục tiêu kinh doanh hay không. Đợi cuối năm rồi phát hành một lần lớn đi ngược nguyên tắc phản hồi sớm và giao hàng theo gia tăng."
    },
    {
      id: "B94", domain: "business", area: "integration", topic: "Dùng công cụ AI với dữ liệu khách hàng",
      q: {
        en: "A project manager on a hybrid insurance project is under deadline pressure. A team member suggests pasting claim records, including customer names and medical details, into a free public AI chatbot to draft test scenarios faster. No AI-use policy has been issued for this project. What should the project manager do?",
        vi: "Một quản lý dự án lai (hybrid) trong lĩnh vực bảo hiểm đang chịu áp lực hạn chót. Một thành viên đề nghị dán hồ sơ bồi thường, gồm tên khách hàng và thông tin y tế, vào một chatbot AI công cộng miễn phí để soạn kịch bản kiểm thử nhanh hơn. Dự án chưa có chính sách về việc dùng AI. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Allow it for this week only, because the data is used just to draft internal test scenarios and the schedule is currently at risk.", vi: "Cho phép chỉ trong tuần này, vì dữ liệu chỉ dùng để soạn kịch bản kiểm thử nội bộ và tiến độ hiện đang có rủi ro." },
        { en: "Decline the practice, confirm privacy rules and policy with the compliance function, and use anonymised or synthetic data instead.", vi: "Từ chối cách làm này, xác nhận quy định bảo mật và chính sách với bộ phận tuân thủ, và dùng dữ liệu đã ẩn danh hoặc dữ liệu tổng hợp thay thế." },
        { en: "Approve it if the vendor's website says it takes privacy seriously, and record the vendor's statement in the project files.", vi: "Chấp thuận nếu trang web của nhà cung cấp nói họ coi trọng quyền riêng tư, và lưu tuyên bố đó vào hồ sơ dự án." },
        { en: "Ask the team member to continue but to remove customer names, leaving the medical details because they are the most useful for test design.", vi: "Yêu cầu thành viên cứ tiếp tục nhưng xóa tên khách hàng, giữ lại thông tin y tế vì chúng hữu ích nhất cho thiết kế kiểm thử." }
      ],
      a: 1,
      exp: "Đáp án đúng: dữ liệu bồi thường có thông tin cá nhân và y tế thuộc loại nhạy cảm, nên đưa lên công cụ công cộng có thể vi phạm luật bảo vệ dữ liệu và chính sách công ty. Quản lý dự án phải dừng cách làm này, xác nhận quy định với bộ phận tuân thủ và dùng dữ liệu ẩn danh hoặc tổng hợp để vẫn đạt mục tiêu tiến độ. Cho phép tạm thời vì áp lực tiến độ là coi nhẹ rủi ro pháp lý. Dựa vào lời quảng cáo của nhà cung cấp không phải là thẩm định tuân thủ. Chỉ xóa tên nhưng giữ thông tin y tế vẫn để lộ dữ liệu nhạy cảm và có thể xác định lại danh tính."
    },
    {
      id: "B95", domain: "business", area: "stakeholder", topic: "Công đoàn và tự động hóa",
      q: {
        en: "A manufacturer is introducing robotic assembly on a plant line that will change the jobs of 120 workers. The workers' union has not been involved so far and is now voicing opposition in local media. As project manager, what should you do FIRST?",
        vi: "Một nhà sản xuất đưa robot lắp ráp vào một dây chuyền, làm thay đổi công việc của 120 công nhân. Công đoàn chưa được tham gia từ đầu và nay lên tiếng phản đối trên truyền thông địa phương. Là quản lý dự án, anh/chị nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Respond to the media statement with a press release explaining the productivity benefits, so that public opinion starts to support the project.", vi: "Đáp lại phát biểu trên truyền thông bằng thông cáo báo chí giải thích lợi ích năng suất, để dư luận bắt đầu ủng hộ dự án." },
        { en: "Ask HR to prepare redundancy packages for all 120 workers so that a plan is ready if the union continues to resist the change.", vi: "Nhờ nhân sự chuẩn bị gói thôi việc cho cả 120 công nhân để có sẵn phương án nếu công đoàn tiếp tục phản đối." },
        { en: "Postpone talking with the union until the installation dates are fixed, so that the union can react to concrete, final dates.", vi: "Hoãn trao đổi với công đoàn đến khi ngày lắp đặt được chốt, để công đoàn phản hồi trên các mốc cụ thể và cuối cùng." },
        { en: "Meet union representatives with HR and the sponsor to understand concerns, share the plan and explore retraining and role options.", vi: "Gặp đại diện công đoàn cùng nhân sự và nhà tài trợ để hiểu mối lo ngại, chia sẻ kế hoạch và cùng tìm phương án đào tạo lại, chuyển đổi vai trò." }
      ],
      a: 3,
      exp: "Đáp án đúng: công đoàn là bên liên quan có quyền lực và bị ảnh hưởng trực tiếp, vừa bị bỏ qua từ đầu. Việc đầu tiên là chủ động gặp trực tiếp cùng nhân sự và nhà tài trợ để lắng nghe, chia sẻ kế hoạch và cùng tìm giải pháp như đào tạo lại, bố trí vai trò mới. Phát thông cáo báo chí mà chưa đối thoại sẽ làm căng thẳng thêm. Chuẩn bị gói thôi việc khi chưa trao đổi là kết luận vội, vượt quyền và gây mất niềm tin. Hoãn gặp đến khi chốt ngày lắp đặt khiến công đoàn bị đặt trước việc đã rồi."
    },
    {
      id: "B96", domain: "business", area: "stakeholder", topic: "Đánh giá mức sẵn sàng thay đổi",
      q: {
        en: "A hospital group will replace paper nursing records with an electronic system across 14 wards in a hybrid project. Before finalising the rollout approach, the project manager wants to assess how ready the nursing staff are for the change. Which TWO actions best serve this purpose? (Choose TWO.)",
        vi: "Một tập đoàn bệnh viện sẽ thay hồ sơ điều dưỡng giấy bằng hệ thống điện tử tại 14 khoa trong một dự án lai (hybrid). Trước khi chốt cách triển khai, quản lý dự án muốn đánh giá mức độ sẵn sàng của điều dưỡng đối với thay đổi. Hai hành động nào phục vụ mục đích này tốt nhất? (Chọn HAI.)"
      },
      opts: [
        { en: "Count how many nurses attended the vendor's product demonstration and treat attendance as proof that the wards are ready.", vi: "Đếm số điều dưỡng dự buổi demo của nhà cung cấp và coi việc tham dự là bằng chứng các khoa đã sẵn sàng." },
        { en: "Run short surveys and ward-level interviews to learn nurses' concerns, digital skills and the workload effects of the change.", vi: "Thực hiện khảo sát ngắn và phỏng vấn theo từng khoa để biết lo ngại, kỹ năng số của điều dưỡng và tác động của thay đổi lên khối lượng công việc." },
        { en: "Set the go-live date first and measure readiness afterwards, adjusting only the training budget if gaps appear.", vi: "Chốt ngày go-live trước rồi đo mức sẵn sàng sau, chỉ điều chỉnh ngân sách đào tạo nếu xuất hiện khoảng trống." },
        { en: "Map each ward's current workflows and identify change champions and the groups likely to be most affected by the new system.", vi: "Lập sơ đồ quy trình làm việc hiện tại của từng khoa, xác định những người đại diện thay đổi và nhóm có khả năng bị ảnh hưởng nhiều nhất bởi hệ thống mới." },
        { en: "Ask ward managers to confirm in a single email that their teams are ready, and record the replies as the readiness result.", vi: "Yêu cầu trưởng khoa xác nhận qua một email rằng nhóm của họ đã sẵn sàng, và ghi nhận các phản hồi làm kết quả đánh giá." }
      ],
      a: [1, 3],
      exp: "Đáp án đúng: đánh giá mức sẵn sàng thay đổi (change readiness) cần dữ liệu thật từ người bị ảnh hưởng: khảo sát và phỏng vấn theo khoa để hiểu lo ngại, kỹ năng và tác động khối lượng công việc, cùng việc lập bản đồ quy trình hiện tại và xác định champion cùng nhóm chịu ảnh hưởng nhiều nhất. Phải chọn đủ cả hai đáp án đúng. Số người dự demo chỉ đo mức tham dự, không đo sự sẵn sàng. Chốt ngày go-live trước rồi mới đo là đảo ngược thứ tự phân tích. Một email xác nhận của trưởng khoa là tự báo cáo thiếu kiểm chứng, bỏ qua tiếng nói của điều dưỡng."
    },
    {
      id: "B97", domain: "business", area: "risk", topic: "Gián đoạn chuỗi cung ứng",
      q: {
        en: "A construction project in Southeast Asia depends on imported steel from a single supplier whose country has just announced export restrictions that may start in two months. The steel delivery is on the critical path. What should the project manager do FIRST?",
        vi: "Một dự án xây dựng ở Đông Nam Á phụ thuộc vào thép nhập khẩu từ một nhà cung cấp duy nhất, và quốc gia của nhà cung cấp vừa công bố hạn chế xuất khẩu có thể bắt đầu sau hai tháng. Việc giao thép nằm trên đường găng. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Assess the impact on cost and the critical path, evaluate alternative suppliers and early purchasing, and update the risk register.", vi: "Đánh giá tác động đến chi phí và đường găng, xem xét nhà cung cấp thay thế và phương án mua sớm, rồi cập nhật sổ đăng ký rủi ro." },
        { en: "Place the entire steel order with the current supplier immediately, without checking budget authority, to secure the stock before the ban starts.", vi: "Đặt toàn bộ đơn thép với nhà cung cấp hiện tại ngay lập tức, không kiểm tra thẩm quyền ngân sách, để giữ hàng trước khi lệnh cấm bắt đầu." },
        { en: "Wait until the restrictions are formally in force before acting, because the announcement might still be changed, softened or withdrawn.", vi: "Chờ đến khi hạn chế chính thức có hiệu lực mới hành động, vì thông báo vẫn có thể bị thay đổi, nới lỏng hoặc rút lại." },
        { en: "Tell the client the completion date must move by whatever delay results, and pause further planning until the client agrees to this.", vi: "Báo khách hàng rằng ngày hoàn thành phải lùi theo bất kỳ độ trễ nào phát sinh, và tạm dừng lập kế hoạch đến khi khách đồng ý." }
      ],
      a: 0,
      exp: "Đáp án đúng: đây là rủi ro bên ngoài (địa chính trị, chuỗi cung ứng) chưa xảy ra nhưng có tín hiệu rõ, nên cần phân tích tác động lên chi phí và đường găng, tìm phương án thay thế hoặc mua sớm, và cập nhật sổ rủi ro để có kế hoạch ứng phó chủ động. Đặt toàn bộ đơn hàng mà không kiểm tra thẩm quyền ngân sách là vượt quyền và có thể tăng chi phí không cần thiết. Chờ đến khi lệnh có hiệu lực thì đã mất thời gian xử lý. Tuyên bố lùi ngày hoàn thành và dừng lập kế hoạch là thụ động, chưa phân tích hay thử giảm thiểu."
    },
    {
      id: "B98", domain: "business", area: "risk", topic: "Quy định dự thảo chưa ban hành",
      q: {
        en: "A fintech team using a hybrid approach is building a payments app. A central bank has published a draft rule, open for comment, that would require stronger customer identity checks within nine months. The rule may change before it is final. How should the project manager respond?",
        vi: "Một nhóm fintech dùng cách tiếp cận lai (hybrid) đang xây ứng dụng thanh toán. Ngân hàng trung ương công bố dự thảo quy định, đang lấy ý kiến, yêu cầu xác minh danh tính khách hàng chặt hơn trong vòng chín tháng. Quy định có thể thay đổi trước khi chính thức. Quản lý dự án nên phản ứng thế nào?"
      },
      opts: [
        { en: "Ignore the draft until it becomes law, because spending effort on rules that may still change would waste the team's limited capacity.", vi: "Bỏ qua dự thảo cho đến khi thành luật, vì tốn công cho quy định còn có thể thay đổi sẽ lãng phí năng lực hạn chế của nhóm." },
        { en: "Add every possible identity-check feature to the current sprint at once, so that the product meets the strictest reading of the draft rule.", vi: "Đưa mọi tính năng xác minh danh tính có thể có vào sprint hiện tại ngay, để sản phẩm đáp ứng cách hiểu nghiêm ngặt nhất của dự thảo." },
        { en: "Record it as a regulatory risk with an owner, estimate the impact on backlog and schedule, and set a trigger for acting on the final rule.", vi: "Ghi nhận là rủi ro về quy định có người chịu trách nhiệm, ước lượng tác động lên backlog và tiến độ, và đặt ngưỡng kích hoạt để hành động khi quy định chính thức." },
        { en: "Ask the legal team to lobby the central bank to withdraw the proposal, because protecting the schedule is the project's responsibility above all.", vi: "Nhờ bộ phận pháp chế vận động ngân hàng trung ương rút đề xuất, vì bảo vệ tiến độ là trách nhiệm hàng đầu của dự án." }
      ],
      a: 2,
      exp: "Đáp án đúng: dự thảo quy định là một rủi ro pháp lý: chưa chắc xảy ra nhưng có thể tác động lớn. Cách xử lý chủ động là ghi vào sổ rủi ro, giao người theo dõi quá trình ban hành, ước lượng tác động lên backlog và tiến độ, và đặt dấu hiệu kích hoạt để điều chỉnh khi quy định chính thức. Phớt lờ đến khi thành luật khiến nhóm bị động và có thể không đủ thời gian. Làm ngay mọi tính năng theo cách hiểu khắt khe nhất là phản ứng thái quá, gây lãng phí và lệch ưu tiên. Vận động rút dự thảo không phải vai trò của dự án và không phải cách quản lý rủi ro tuân thủ."
    },
    {
      id: "B99", domain: "business", area: "procurement", topic: "Giấy phép mã nguồn mở",
      q: {
        en: "A product team in an agile project wants to embed an open-source library in software the company will sell. A developer notes that the library's licence requires any distributed product containing it to be released under the same open licence. What should the project manager do?",
        vi: "Một nhóm sản phẩm trong dự án agile muốn nhúng một thư viện mã nguồn mở vào phần mềm công ty sẽ bán. Một lập trình viên lưu ý giấy phép của thư viện yêu cầu mọi sản phẩm phân phối có chứa nó phải được phát hành theo cùng giấy phép mở. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Include the library, because open-source software is free to use and the licence terms only apply to those who modify its code.", vi: "Đưa thư viện vào, vì phần mềm mã nguồn mở được dùng miễn phí và điều khoản giấy phép chỉ áp dụng cho người sửa đổi mã của nó." },
        { en: "Remove the licence notice from the build so that customers are not confused by it, and continue development to protect the release date.", vi: "Xóa thông báo giấy phép khỏi bản build để khách hàng không bối rối, và tiếp tục phát triển để bảo vệ ngày phát hành." },
        { en: "Let the developer decide, since technical selection of libraries is the team's responsibility and licensing is a matter for each developer.", vi: "Để lập trình viên tự quyết, vì chọn thư viện kỹ thuật là trách nhiệm của nhóm và giấy phép là việc của từng lập trình viên." },
        { en: "Ask legal and procurement to review the licence terms, then decide on using the library only after compatible terms or an alternative are confirmed.", vi: "Nhờ pháp chế và bộ phận mua sắm rà soát điều khoản giấy phép, rồi chỉ quyết định dùng thư viện sau khi xác nhận có điều khoản tương thích hoặc phương án thay thế." }
      ],
      a: 3,
      exp: "Đáp án đúng: điều khoản giấy phép mã nguồn mở có thể ràng buộc nghĩa vụ pháp lý (ví dụ buộc phát hành mã nguồn của sản phẩm), nên cần pháp chế và mua sắm rà soát trước khi đưa thư viện vào sản phẩm thương mại, và chỉ quyết định sau khi có điều khoản phù hợp hoặc giải pháp thay thế. Cho rằng mã nguồn mở là miễn phí và chỉ ràng buộc người sửa đổi là hiểu sai điều khoản. Xóa thông báo giấy phép là vi phạm bản quyền và thiếu trung thực. Để từng lập trình viên tự quyết giao trách nhiệm pháp lý cho người không có thẩm quyền."
    },
    {
      id: "B100", domain: "business", area: "procurement", topic: "Điều khoản thay đổi luật trong hợp đồng",
      q: {
        en: "A government agency signed a fixed-price contract with a vendor to build a tax portal. Midway, new legislation requires reporting features that were not in the contract. The vendor says the work is out of scope; the agency's business owner says the vendor must absorb it. What should the project manager do?",
        vi: "Một cơ quan nhà nước ký hợp đồng giá cố định với nhà cung cấp để xây cổng thuế. Giữa chừng, luật mới yêu cầu các tính năng báo cáo không có trong hợp đồng. Nhà cung cấp nói đó là ngoài phạm vi; chủ nghiệp vụ của cơ quan cho rằng nhà cung cấp phải tự chịu. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Instruct the vendor to start the added work immediately and settle the price afterwards, so that the legal deadline is not put at risk.", vi: "Chỉ đạo nhà cung cấp bắt đầu ngay phần việc thêm và thỏa thuận giá sau, để hạn chót pháp lý không bị đe dọa." },
        { en: "Support the business owner's position and withhold the next milestone payment until the vendor agrees to deliver the added features free of charge.", vi: "Ủng hộ quan điểm của chủ nghiệp vụ và giữ lại khoản thanh toán mốc tiếp theo cho đến khi nhà cung cấp đồng ý giao các tính năng thêm miễn phí." },
        { en: "Review the contract's change-in-law and change-control terms with procurement and legal, then raise a formal change request for both scope and price.", vi: "Rà soát các điều khoản thay đổi luật và kiểm soát thay đổi của hợp đồng cùng mua sắm và pháp chế, rồi lập yêu cầu thay đổi chính thức về cả phạm vi và giá." },
        { en: "Treat the new features as a project risk and carry on, assuming the vendor will include them during final acceptance testing.", vi: "Coi các tính năng mới là một rủi ro của dự án và cứ tiếp tục, giả định nhà cung cấp sẽ đưa chúng vào trong kiểm thử nghiệm thu cuối." }
      ],
      a: 2,
      exp: "Đáp án đúng: thay đổi luật giữa chừng là thay đổi bên ngoài tác động tới phạm vi hợp đồng. Quản lý dự án cần đọc các điều khoản thay đổi luật và kiểm soát thay đổi, phối hợp mua sắm và pháp chế, rồi dùng yêu cầu thay đổi chính thức để thống nhất phạm vi, giá và tiến độ. Chỉ đạo làm trước, bàn giá sau là bỏ qua kiểm soát thay đổi và tạo tranh chấp thanh toán. Giữ tiền để ép nhà cung cấp làm miễn phí là hành vi thiếu cơ sở hợp đồng, làm xấu quan hệ. Coi đây là rủi ro và hy vọng nhà cung cấp tự làm là giả định không có căn cứ."
    },
    {
      id: "B101", domain: "business", area: "quality", topic: "Chứng nhận tiêu chuẩn ngành trước go-live",
      q: {
        en: "A predictive project is building a payment-processing platform for retail banks. The contract requires certification against an industry security standard before go-live, and the certification body needs about eight weeks for its audit. The schedule currently shows the audit request after testing ends. What should the project manager do?",
        vi: "Một dự án theo hướng dự đoán (predictive) đang xây nền tảng xử lý thanh toán cho các ngân hàng bán lẻ. Hợp đồng yêu cầu được chứng nhận theo tiêu chuẩn an ninh ngành trước go-live, và tổ chức chứng nhận cần khoảng tám tuần để đánh giá. Tiến độ hiện đặt yêu cầu đánh giá sau khi kiểm thử kết thúc. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Keep the plan unchanged and submit the audit request after testing, since certification bodies can usually shorten an audit if asked politely.", vi: "Giữ nguyên kế hoạch và gửi yêu cầu đánh giá sau kiểm thử, vì tổ chức chứng nhận thường rút ngắn được đánh giá nếu đề nghị lịch sự." },
        { en: "Bring the audit booking and evidence preparation forward in the project schedule, and build the standard's controls into design and test activities.", vi: "Đưa việc đặt lịch đánh giá và chuẩn bị bằng chứng lên sớm hơn trong tiến độ dự án, và đưa các biện pháp kiểm soát của tiêu chuẩn vào hoạt động thiết kế và kiểm thử." },
        { en: "Ask the bank to waive the certification requirement, because test results already show that the platform meets all of its security needs.", vi: "Đề nghị ngân hàng miễn yêu cầu chứng nhận, vì kết quả kiểm thử đã cho thấy nền tảng đáp ứng mọi nhu cầu an ninh của họ." },
        { en: "Plan to go live without certification and treat the audit as a post-project activity owned by the operations team after handover.", vi: "Lên kế hoạch go-live khi chưa có chứng nhận và coi việc đánh giá là hoạt động sau dự án do đội vận hành phụ trách sau bàn giao." }
      ],
      a: 1,
      exp: "Đáp án đúng: chứng nhận theo tiêu chuẩn ngành là yêu cầu hợp đồng và có thời gian chờ cố định, nên phải đưa lịch đánh giá và việc chuẩn bị bằng chứng lên sớm, đồng thời xây dựng các biện pháp kiểm soát của tiêu chuẩn vào thiết kế và kiểm thử ngay từ đầu (xây dựng chất lượng vào sản phẩm). Giữ nguyên kế hoạch và trông chờ vào việc rút ngắn đánh giá là đặt cược vào điều ngoài tầm kiểm soát. Xin miễn yêu cầu là làm thay đổi điều khoản đã ký mà không có cơ sở. Go-live không chứng nhận là vi phạm hợp đồng."
    },
    {
      id: "B102", domain: "business", area: "quality", topic: "Agile trong môi trường quy định chặt",
      q: {
        en: "A medical-device software team has adopted Scrum. The regulator requires documented design controls, risk analysis and traceability from requirements to tests before market approval. Some team members say these documents conflict with agile values. What is the BEST approach?",
        vi: "Một nhóm phần mềm thiết bị y tế đã áp dụng Scrum. Cơ quan quản lý yêu cầu hồ sơ kiểm soát thiết kế, phân tích rủi ro và truy vết từ yêu cầu đến kiểm thử trước khi cấp phép lưu hành. Một số thành viên cho rằng các tài liệu này mâu thuẫn với giá trị agile. Cách tiếp cận TỐT NHẤT là gì?"
      },
      opts: [
        { en: "Build the required traceability and documentation into the Definition of Done, so that regulatory evidence is produced incrementally in each sprint.", vi: "Đưa yêu cầu truy vết và tài liệu vào Definition of Done, để bằng chứng theo quy định được tạo dần theo từng sprint." },
        { en: "Postpone all documentation to a single final documentation sprint, so that the team can stay focused on working software and avoid overhead.", vi: "Dồn toàn bộ tài liệu vào một sprint tài liệu cuối cùng, để nhóm tập trung vào phần mềm chạy được và tránh gánh nặng." },
        { en: "Ask the regulator to accept sprint review demonstrations in place of the documented evidence, since working software shows the device is safe.", vi: "Đề nghị cơ quan quản lý chấp nhận buổi demo ở sprint review thay cho bằng chứng bằng tài liệu, vì phần mềm chạy được cho thấy thiết bị an toàn." },
        { en: "Drop Scrum for the whole organisation, because no agile method can be used under any regulated conditions and the regulator would reject it.", vi: "Bỏ Scrum cho cả tổ chức, vì không phương pháp agile nào dùng được trong điều kiện bị quản lý và cơ quan quản lý sẽ bác bỏ." }
      ],
      a: 0,
      exp: "Đáp án đúng: agile vẫn dùng được trong môi trường có quy định nếu yêu cầu tuân thủ được tích hợp vào cách làm: đưa truy vết, phân tích rủi ro và tài liệu vào Definition of Done để bằng chứng được tạo và kiểm tra liên tục mỗi sprint. Dồn tài liệu vào sprint cuối khiến lỗ hổng tuân thủ bị phát hiện muộn và tốn kém để sửa. Xin cơ quan quản lý chấp nhận demo thay cho hồ sơ là yêu cầu họ hạ chuẩn, không phải việc dự án quyết định. Bỏ Scrum cho cả tổ chức là kết luận sai và phản ứng thái quá."
    },
    {
      id: "B103", domain: "process", area: "cost", topic: "Tính ROI đơn giản",
      q: {
        en: "A project to automate invoicing will cost 400,000 USD. The finance team expects benefits of 220,000 USD in each of three years, with no running costs and no other costs. Using simple (undiscounted) ROI, what is the ROI of the project?",
        vi: "Một dự án tự động hóa lập hóa đơn có chi phí 400.000 USD. Bộ phận tài chính kỳ vọng lợi ích 220.000 USD mỗi năm trong ba năm, không có chi phí vận hành hay chi phí nào khác. Dùng ROI đơn giản (không chiết khấu), ROI của dự án là bao nhiêu?"
      },
      opts: [
        { en: "165 percent, found by dividing the total benefits of 660,000 USD by the initial investment of 400,000 USD.", vi: "165 phần trăm, tính bằng tổng lợi ích 660.000 USD chia cho khoản đầu tư ban đầu 400.000 USD." },
        { en: "65 percent, found by dividing the net gain of 260,000 USD (660,000 less 400,000) by the 400,000 USD project cost.", vi: "65 phần trăm, tính bằng lãi ròng 260.000 USD (660.000 trừ 400.000) chia cho chi phí dự án 400.000 USD." },
        { en: "55 percent, found by dividing a single year's benefit of 220,000 USD by the investment of 400,000 USD.", vi: "55 phần trăm, tính bằng lợi ích một năm 220.000 USD chia cho khoản đầu tư 400.000 USD." },
        { en: "39 percent, found by dividing the net gain of 260,000 USD by the total three-year benefits of 660,000 USD.", vi: "39 phần trăm, tính bằng lãi ròng 260.000 USD chia cho tổng lợi ích ba năm 660.000 USD." }
      ],
      a: 1,
      exp: "Đáp án đúng: tổng lợi ích ba năm là 3 x 220.000 = 660.000 USD; lãi ròng = 660.000 - 400.000 = 260.000 USD; ROI = lãi ròng / chi phí = 260.000 / 400.000 = 65 phần trăm. Đáp án 165 phần trăm chia tổng lợi ích (chưa trừ chi phí) cho chi phí, nên là tỷ lệ lợi ích trên chi phí chứ không phải ROI. Đáp án 55 phần trăm chỉ dùng lợi ích một năm. Đáp án 39 phần trăm lấy sai mẫu số (chia cho lợi ích thay vì chi phí đầu tư)."
    },
    {
      id: "B104", domain: "process", area: "cost", topic: "Cấp vốn theo giai đoạn",
      q: {
        en: "A company is developing a new digital product in an agile way and is unsure about customer demand. The finance director must approve the budget. Which funding approach is MOST appropriate to limit financial exposure while keeping the team productive?",
        vi: "Một công ty phát triển sản phẩm số mới theo cách agile và chưa chắc về nhu cầu khách hàng. Giám đốc tài chính phải duyệt ngân sách. Cách cấp vốn nào phù hợp NHẤT để hạn chế rủi ro tài chính mà vẫn giữ năng suất của nhóm?"
      },
      opts: [
        { en: "Release funding in stages tied to validated outcomes, such as pilot adoption results, and formally review the investment at the end of each stage.", vi: "Giải ngân theo từng giai đoạn gắn với kết quả đã được kiểm chứng, như kết quả áp dụng thí điểm, và chính thức rà soát khoản đầu tư cuối mỗi giai đoạn." },
        { en: "Approve the full three-year budget now so that the team never has to pause for funding discussions, and review the spending only at closure.", vi: "Duyệt toàn bộ ngân sách ba năm ngay bây giờ để nhóm không phải dừng vì bàn chuyện vốn, và chỉ rà soát chi tiêu khi đóng dự án." },
        { en: "Fund only one month at a time, and ask the team to prove the full benefits case again before each monthly payment is released.", vi: "Chỉ cấp vốn từng tháng một, và yêu cầu nhóm chứng minh lại toàn bộ lập luận lợi ích trước mỗi lần giải ngân hằng tháng." },
        { en: "Fix the budget to the original requirements list, so that any new learning from customers cannot raise or lower the cost.", vi: "Cố định ngân sách theo danh sách yêu cầu ban đầu, để mọi điều học được từ khách hàng không thể làm tăng hay giảm chi phí." }
      ],
      a: 0,
      exp: "Đáp án đúng: khi nhu cầu còn bất định, cấp vốn theo giai đoạn gắn với kết quả đã kiểm chứng (stage-gated hoặc incremental funding) vừa giới hạn mức đầu tư có thể mất, vừa cho nhóm đủ ổn định để làm việc. Duyệt toàn bộ ngân sách ba năm ngay dồn rủi ro vào phía tổ chức và bỏ qua phản hồi thị trường. Cấp vốn từng tháng và bắt chứng minh lại toàn bộ lập luận gây gánh nặng hành chính và phá vỡ năng suất. Cố định ngân sách theo danh sách yêu cầu ban đầu đi ngược tinh thần agile là thích ứng theo điều học được."
    },
    {
      id: "B105", domain: "business", area: "scope", topic: "Đối thủ ra mắt tính năng mới",
      q: {
        en: "In an agile project for an online grocery app, a competitor has just launched same-day delivery tracking, and customer research shows users now expect it. The product owner wants to respond without losing sight of the product vision. Which THREE actions are most appropriate? (Choose THREE.)",
        vi: "Trong dự án agile cho một ứng dụng bán hàng tạp hóa trực tuyến, một đối thủ vừa ra mắt tính năng theo dõi giao hàng trong ngày và nghiên cứu khách hàng cho thấy người dùng nay kỳ vọng tính năng này. Chủ sản phẩm muốn phản ứng mà không đánh mất tầm nhìn sản phẩm. BA hành động nào phù hợp nhất? (Chọn BA.)"
      },
      opts: [
        { en: "Analyse the competitor move and customer data to estimate the value and cost of a comparable feature.", vi: "Phân tích động thái của đối thủ và dữ liệu khách hàng để ước lượng giá trị và chi phí của một tính năng tương đương." },
        { en: "Add the feature to the current sprint immediately without discussion, because matching competitors outweighs the sprint goal.", vi: "Đưa ngay tính năng vào sprint hiện tại mà không thảo luận, vì theo kịp đối thủ quan trọng hơn mục tiêu sprint." },
        { en: "Ignore the move because the original product vision was approved and any backlog change shows a planning failure.", vi: "Bỏ qua động thái này vì tầm nhìn sản phẩm ban đầu đã được duyệt và mọi thay đổi backlog cho thấy kế hoạch thất bại." },
        { en: "Refine and re-prioritise the backlog with stakeholders, ranking the new feature against existing items by value and risk.", vi: "Tinh chỉnh và sắp xếp lại ưu tiên backlog cùng các bên liên quan, xếp hạng tính năng mới so với các hạng mục hiện có theo giá trị và rủi ro." },
        { en: "Check whether the product roadmap and release plan need updating, and communicate any resulting trade-offs to stakeholders.", vi: "Xem xét lộ trình sản phẩm và kế hoạch phát hành có cần cập nhật không, và thông báo các đánh đổi phát sinh cho các bên liên quan." },
        { en: "Freeze the backlog for the rest of the quarter so that the team is protected from external pressure and distraction.", vi: "Đóng băng backlog đến hết quý để nhóm được bảo vệ khỏi áp lực bên ngoài và sự xao nhãng." }
      ],
      a: [0, 3, 4],
      exp: "Đáp án đúng: khi thị trường thay đổi, chủ sản phẩm phân tích giá trị và chi phí của phản ứng, sắp xếp lại backlog theo giá trị và rủi ro cùng các bên liên quan, và cập nhật lộ trình cũng như thông báo các đánh đổi. Phải chọn đủ cả ba đáp án đúng. Chèn tính năng vào sprint ngay mà không thảo luận phá mục tiêu sprint và bỏ qua phân tích. Bỏ qua động thái đối thủ vì tầm nhìn đã duyệt là cứng nhắc: backlog vốn được thiết kế để thay đổi. Đóng băng backlog cả quý cắt đứt khả năng thích ứng với thị trường."
    },
    {
      id: "B106", domain: "business", area: "schedule", topic: "Hạn chót theo luật định",
      q: {
        en: "A utility must upgrade its billing system before a new energy-pricing law takes effect on 1 January, a date that cannot move. Schedule analysis shows the full planned scope will finish six weeks after the deadline. The sponsor asks for a recommendation. What should the project manager recommend?",
        vi: "Một công ty điện lực phải nâng cấp hệ thống tính cước trước khi luật định giá năng lượng mới có hiệu lực ngày 1 tháng 1, một mốc không thể dời. Phân tích tiến độ cho thấy toàn bộ phạm vi dự kiến sẽ xong sau hạn sáu tuần. Nhà tài trợ yêu cầu đề xuất. Quản lý dự án nên đề xuất gì?"
      },
      opts: [
        { en: "Request that the regulator extend the legal date, because the project plan is the more reliable reference for when compliance is achievable.", vi: "Đề nghị cơ quan quản lý lùi ngày theo luật, vì kế hoạch dự án là căn cứ đáng tin hơn về thời điểm có thể tuân thủ." },
        { en: "Add unpaid overtime for all team members for six weeks, since the legal deadline justifies the personal cost to staff.", vi: "Thêm giờ làm không lương cho mọi thành viên trong sáu tuần, vì hạn chót pháp lý biện minh cho cái giá cá nhân của nhân viên." },
        { en: "Skip testing of the pricing calculations to save time, and plan to correct any defects after the law takes effect.", vi: "Bỏ kiểm thử các phép tính cước để tiết kiệm thời gian, và dự định sửa lỗi sau khi luật có hiệu lực." },
        { en: "Re-plan to deliver the legally required pricing functions first, defer non-mandatory scope to a later release, and show the sponsor the trade-offs.", vi: "Lập lại kế hoạch để giao trước các chức năng tính cước bắt buộc theo luật, hoãn phạm vi không bắt buộc sang bản sau, và trình nhà tài trợ các đánh đổi." }
      ],
      a: 3,
      exp: "Đáp án đúng: hạn pháp lý là ràng buộc cứng, nên cần ưu tiên phạm vi bắt buộc để tuân thủ đúng hạn, hoãn phần không bắt buộc sang bản sau và trình nhà tài trợ các đánh đổi để quyết định. Xin cơ quan quản lý lùi ngày luật cho dự án là không thực tế và đẩy vấn đề cho bên ngoài. Bắt làm thêm giờ không lương là thiếu đạo đức và có thể trái luật lao động. Bỏ kiểm thử các phép tính cước làm tăng nguy cơ sai cước và vi phạm tuân thủ, lấy rủi ro lớn hơn để đổi lấy tiến độ."
    },
    {
      id: "B107", domain: "business", area: "resource", topic: "Văn hóa chỉ huy - kiểm soát khi chuyển agile",
      q: {
        en: "A manufacturer with a strong command-and-control culture is moving a product-development group to agile. Team members wait for the manager's approval before making even small decisions, and sprint commitments are repeatedly missed. What should the project manager do to BEST help the team become self-organising?",
        vi: "Một nhà sản xuất có văn hóa chỉ huy - kiểm soát mạnh đang chuyển một nhóm phát triển sản phẩm sang agile. Các thành viên chờ quản lý duyệt ngay cả quyết định nhỏ, và cam kết sprint liên tục bị lỡ. Quản lý dự án nên làm gì để giúp nhóm tự tổ chức TỐT NHẤT?"
      },
      opts: [
        { en: "Replace the manager's approval with a stricter written approval matrix, so that every decision still has a clearly named approver and an audit trail.", vi: "Thay việc duyệt của quản lý bằng ma trận phê duyệt bằng văn bản chặt hơn, để mọi quyết định vẫn có người duyệt được nêu tên rõ và có dấu vết kiểm toán." },
        { en: "Keep all decisions with the manager until the team has completed a full year of agile delivery with no missed commitments at all.", vi: "Giữ mọi quyết định ở quản lý cho đến khi nhóm hoàn thành trọn một năm giao hàng agile mà không lỡ cam kết nào." },
        { en: "Agree decision boundaries with the manager within which the team may act, then coach the team and recognise decisions it takes on its own.", vi: "Thống nhất với quản lý các ranh giới quyết định mà nhóm được tự hành động, rồi huấn luyện nhóm và ghi nhận các quyết định nhóm tự đưa ra." },
        { en: "Hire an external agile coach to run all of the team's ceremonies so that the team never needs to take on that responsibility.", vi: "Thuê huấn luyện viên agile bên ngoài điều hành mọi sự kiện của nhóm để nhóm không bao giờ phải nhận trách nhiệm đó." }
      ],
      a: 2,
      exp: "Đáp án đúng: văn hóa tổ chức không đổi bằng chỉ thị. Cách hiệu quả là cùng quản lý xác định ranh giới quyết định để nhóm được tự hành động an toàn, đồng thời huấn luyện và ghi nhận các quyết định tự chủ, từ đó dần xây dựng niềm tin. Ma trận phê duyệt chặt hơn củng cố đúng thói quen chờ duyệt. Giữ mọi quyết định ở quản lý trong cả năm khiến nhóm không có cơ hội học tự chủ. Thuê huấn luyện viên điều hành mọi sự kiện thay nhóm tạo sự phụ thuộc, trong khi nhóm cần tự sở hữu cách làm việc."
    },
    {
      id: "B108", domain: "business", area: "communications", topic: "Củng cố việc sử dụng sau go-live",
      q: {
        en: "Three weeks after a predictive project replaced a legacy order system, a survey shows staff understand the reasons for the change and passed the training, yet many still use old spreadsheets alongside the new system. Which communication action is MOST appropriate to sustain adoption?",
        vi: "Ba tuần sau khi một dự án theo hướng dự đoán (predictive) thay hệ thống đặt hàng cũ, khảo sát cho thấy nhân viên hiểu lý do thay đổi và đã qua đào tạo, nhưng nhiều người vẫn dùng bảng tính cũ song song với hệ thống mới. Hành động truyền thông nào phù hợp NHẤT để duy trì việc áp dụng?"
      },
      opts: [
        { en: "Send another announcement that repeats the reasons for the change, because lack of awareness is the main obstacle to adoption.", vi: "Gửi thêm một thông báo nhắc lại lý do thay đổi, vì thiếu nhận thức là trở ngại chính của việc áp dụng." },
        { en: "Close the project on schedule and pass any remaining adoption issues to the help desk to be handled as normal support tickets.", vi: "Đóng dự án đúng hạn và chuyển các vấn đề áp dụng còn lại cho help desk xử lý như các phiếu hỗ trợ thông thường." },
        { en: "Instruct managers to block access to the old spreadsheets without notice and without explanation, so that staff are forced to use the new system.", vi: "Chỉ đạo các quản lý chặn truy cập bảng tính cũ mà không báo trước và không giải thích, để nhân viên buộc phải dùng hệ thống mới." },
        { en: "Share usage results and success stories, gather feedback from users and managers, and have managers reinforce the new way of working.", vi: "Chia sẻ kết quả sử dụng và câu chuyện thành công, thu thập phản hồi từ người dùng và quản lý, và để quản lý củng cố cách làm việc mới." }
      ],
      a: 3,
      exp: "Đáp án đúng: nhân viên đã hiểu lý do và đã được đào tạo, nên vấn đề nằm ở giai đoạn củng cố (reinforcement) thay đổi: chia sẻ kết quả và câu chuyện thành công, lắng nghe phản hồi để tìm rào cản thực tế và để quản lý trực tiếp củng cố cách làm mới. Gửi thêm thông báo giải thích lý do là xử lý sai nguyên nhân vì họ đã hiểu rồi. Đóng dự án và đẩy vấn đề cho help desk bỏ rơi mục tiêu áp dụng, tức là giá trị của dự án. Chặn bảng tính đột ngột không giải thích gây phản ứng và có thể làm gián đoạn công việc."
    },
    {
      id: "B109", domain: "business", area: "communications", topic: "Báo cáo sự cố rò rỉ dữ liệu",
      q: {
        en: "During a hybrid project for a retail loyalty program in the EU, a developer discovers that a misconfigured test database exposed customer email addresses to the internet for two days. The organisation's data protection officer has not yet been told. What should the project manager do FIRST?",
        vi: "Trong một dự án lai (hybrid) về chương trình khách hàng thân thiết bán lẻ tại EU, một lập trình viên phát hiện cơ sở dữ liệu kiểm thử cấu hình sai đã để lộ địa chỉ email khách hàng ra internet trong hai ngày. Cán bộ bảo vệ dữ liệu của tổ chức chưa được báo. Quản lý dự án nên làm gì ĐẦU TIÊN?"
      },
      opts: [
        { en: "Fix the configuration quietly, confirm that no customer complaints have arrived, and mention the incident in the next monthly status report.", vi: "Lặng lẽ sửa cấu hình, xác nhận chưa có khiếu nại nào từ khách hàng, và nhắc sự cố trong báo cáo tình hình tháng tới." },
        { en: "Contain the exposure and report it at once to the data protection officer and sponsor so regulator-notification duties can be assessed in good time.", vi: "Khoanh vùng việc lộ dữ liệu và báo ngay cho cán bộ bảo vệ dữ liệu và nhà tài trợ để đánh giá thật kịp thời nghĩa vụ thông báo cho cơ quan quản lý." },
        { en: "Email all affected customers directly from the project team with a draft apology, before any internal review of the facts takes place.", vi: "Gửi email trực tiếp cho mọi khách hàng bị ảnh hưởng từ nhóm dự án kèm bản nháp xin lỗi, trước khi có bất kỳ rà soát nội bộ nào về sự việc." },
        { en: "Wait until the investigation proves that data was actually accessed, because reporting an unproven incident would damage the project's reputation.", vi: "Chờ đến khi điều tra chứng minh dữ liệu thực sự bị truy cập, vì báo một sự cố chưa được chứng minh sẽ làm tổn hại uy tín dự án." }
      ],
      a: 1,
      exp: "Đáp án đúng: luật bảo vệ dữ liệu thường quy định thời hạn rất ngắn để thông báo vi phạm cho cơ quan quản lý, nên việc đầu tiên là khoanh vùng sự cố và báo ngay cho cán bộ bảo vệ dữ liệu và nhà tài trợ để họ đánh giá nghĩa vụ pháp lý. Lặng lẽ sửa rồi chỉ nhắc trong báo cáo tháng là che giấu và vi phạm thời hạn. Tự gửi email xin lỗi cho khách hàng từ nhóm dự án khi chưa rà soát nội bộ là vượt thẩm quyền và có thể thông tin sai. Chờ chứng minh dữ liệu bị truy cập làm mất thời gian thông báo bắt buộc."
    },
    {
      id: "B110", domain: "process", area: "integration", topic: "Chủ sở hữu lợi ích sau bàn giao",
      q: {
        en: "A predictive project to consolidate two warehouse systems is entering closure. The benefits management plan lists a target of 12% lower inventory holding cost but names no one responsible for tracking it after handover. What should the project manager do FIRST?",
        vi: "Một dự án predictive hợp nhất hai hệ thống kho đang bước vào giai đoạn đóng. Kế hoạch quản lý lợi ích đặt mục tiêu giảm 12% chi phí tồn kho nhưng không nêu ai chịu trách nhiệm theo dõi sau bàn giao. Quản lý dự án nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Close the project on schedule and leave it to the finance department to decide later whether the inventory target is still worth measuring.", vi: "Đóng dự án đúng hạn và để phòng tài chính quyết định sau xem mục tiêu tồn kho có còn đáng đo hay không." },
        { en: "Ask the sponsor to name a benefit owner in the operations business and record the owner, metric and review dates in the plan.", vi: "Đề nghị nhà tài trợ chỉ định một chủ sở hữu lợi ích ở khối vận hành và ghi người đó, chỉ số, mốc rà soát vào kế hoạch." },
        { en: "Keep the project open until the 12% target is reached, because benefits only count once the full saving has been realised.", vi: "Giữ dự án mở cho đến khi đạt mục tiêu 12%, vì lợi ích chỉ được tính khi khoản tiết kiệm đầy đủ đã thành hiện thực." },
        { en: "Add a final task for the project team to report the inventory savings every quarter for the next two years under the project budget.", vi: "Thêm một đầu việc cuối cho nhóm dự án báo cáo mức tiết kiệm tồn kho mỗi quý trong hai năm tới bằng ngân sách dự án." }
      ],
      a: 1,
      exp: "Đáp án đúng: lợi ích chỉ thành hiện thực sau khi sản phẩm vào vận hành, nên cần một chủ sở hữu lợi ích (benefit owner) ở đơn vị kinh doanh, cùng chỉ số đo và lịch rà soát, được ghi trong kế hoạch quản lý lợi ích trước khi nhóm dự án giải tán. Đóng dự án rồi để tài chính tự quyết là bỏ rơi lợi ích, làm giá trị của business case không ai chịu trách nhiệm. Giữ dự án mở đến khi đạt 12% là sai vì dự án có phạm vi và thời hạn hữu hạn, còn lợi ích thường chỉ đo được lâu sau khi đóng. Giao nhóm dự án báo cáo hai năm bằng ngân sách dự án là không khả thi: nhóm đã giải tán và ngân sách đã đóng, việc theo dõi phải thuộc về tổ chức vận hành."
    },
    {
      id: "B111", domain: "process", area: "integration", topic: "Dừng sớm khi giá trị cận biên giảm",
      q: {
        en: "A product team's burnup chart shows that each of the last four sprints delivered features worth about half the estimated business value of the sprint before, while the cost per sprint stays constant. The Product Owner wants to continue to use the full budget. What should the project manager recommend?",
        vi: "Biểu đồ burnup của một nhóm sản phẩm cho thấy mỗi sprint trong bốn sprint gần nhất tạo ra tính năng có giá trị kinh doanh ước tính chỉ bằng khoảng một nửa sprint trước, trong khi chi phí mỗi sprint không đổi. Product Owner muốn tiếp tục để dùng hết ngân sách. Quản lý dự án nên đề xuất gì?"
      },
      opts: [
        { en: "Present the declining value-per-sprint data to the sponsor and steering group and propose a decision to stop, pivot or fund the remaining work.", vi: "Trình bày dữ liệu giá trị mỗi sprint đang giảm cho nhà tài trợ và ban chỉ đạo, đề xuất quyết định dừng, chuyển hướng hay tài trợ phần việc còn lại." },
        { en: "Continue until the budget is used up, because stopping with unspent funds would suggest the original estimate was wrong and hurt the team's credibility.", vi: "Tiếp tục đến khi dùng hết ngân sách, vì dừng khi còn tiền sẽ cho thấy ước tính ban đầu sai và làm giảm uy tín của nhóm." },
        { en: "Cancel the remaining sprints and release the team at once, because the project manager can end work whenever value per sprint drops below its cost.", vi: "Hủy các sprint còn lại và giải phóng nhóm ngay, vì quản lý dự án có thể chấm dứt công việc bất cứ khi nào giá trị mỗi sprint thấp hơn chi phí." },
        { en: "Reduce the team size by half so that cost per sprint matches the lower value, then keep delivering the backlog in its present order without review.", vi: "Giảm nhóm một nửa để chi phí mỗi sprint khớp với giá trị thấp hơn, rồi tiếp tục giao backlog theo thứ tự hiện tại mà không rà soát lại." }
      ],
      a: 0,
      exp: "Đáp án đúng: dữ liệu giá trị cận biên giảm là căn cứ để người có thẩm quyền (nhà tài trợ, ban chỉ đạo) quyết định dừng, chuyển hướng hay tiếp tục đầu tư; quản lý dự án chuẩn bị số liệu minh bạch và đề xuất phương án. Dùng hết ngân sách chỉ vì còn tiền là rơi vào cạm bẫy chi tiêu cho đủ, trong khi nguyên tắc agile là tối đa hóa giá trị chứ không phải tiêu hết ngân sách. Tự hủy các sprint là vượt thẩm quyền: quyết định chấm dứt đầu tư thuộc về nhà tài trợ và ban quản trị. Giảm nhóm một nửa mà không rà soát backlog là xử lý triệu chứng, không trả lời câu hỏi liệu phần việc còn lại có đáng làm hay không."
    },
    {
      id: "B112", domain: "business", area: "integration", topic: "Đánh giá mức độ sẵn sàng thay đổi",
      q: {
        en: "A manufacturer will roll out a new ERP system to three plants over six months. A readiness survey shows plants 1 and 3 are well prepared, but plant 2 scores low on understanding of the change and on manager support. What should the project manager do NEXT?",
        vi: "Một nhà sản xuất sẽ triển khai hệ thống ERP mới cho ba nhà máy trong sáu tháng. Khảo sát mức độ sẵn sàng cho thấy nhà máy 1 và 3 chuẩn bị tốt, nhưng nhà máy 2 điểm thấp về hiểu biết đối với thay đổi và về sự ủng hộ của quản lý. Quản lý dự án nên làm gì TIẾP THEO?"
      },
      opts: [
        { en: "Delay the whole rollout until plant 2 reaches the same readiness level as the other plants, so that all three sites go live together on one date.", vi: "Hoãn toàn bộ triển khai cho đến khi nhà máy 2 đạt mức sẵn sàng như các nhà máy khác, để cả ba địa điểm go-live cùng một ngày." },
        { en: "Keep the uniform rollout plan and give plant 2 the same training material as the others, because consistency across sites keeps support costs low.", vi: "Giữ kế hoạch triển khai đồng nhất và đưa cho nhà máy 2 cùng tài liệu đào tạo như các nơi khác, vì tính nhất quán giúp chi phí hỗ trợ thấp." },
        { en: "Ask the plant 2 manager to enforce training attendance and report resistant employees to human resources before go-live so problems surface early.", vi: "Yêu cầu quản lý nhà máy 2 bắt buộc tham dự đào tạo và báo nhân viên chống đối cho phòng nhân sự trước go-live để vấn đề lộ ra sớm." },
        { en: "Analyse the survey readiness gaps with plant 2 leaders and add targeted actions such as sponsor visits, local champions and coaching to the change plan.", vi: "Phân tích khoảng trống về mức sẵn sàng từ khảo sát cùng lãnh đạo nhà máy 2 và đưa vào kế hoạch thay đổi các hành động riêng như nhà tài trợ đến thăm, người ủng hộ tại chỗ và kèm cặp." }
      ],
      a: 3,
      exp: "Đáp án đúng: kết quả đánh giá mức độ sẵn sàng (readiness assessment) phải được dùng để điều chỉnh kế hoạch quản lý thay đổi, với các biện pháp nhắm vào đúng khoảng trống: hiểu biết thấp và thiếu ủng hộ của quản lý thì cần sự tham gia của nhà tài trợ, người ủng hộ tại chỗ và kèm cặp. Hoãn cả dự án chỉ vì một điểm là phản ứng quá mức, làm trễ lợi ích của hai nhà máy đã sẵn sàng. Giữ nguyên kế hoạch đồng nhất bỏ qua dữ liệu vừa thu thập và để rủi ro áp dụng thấp xảy ra. Ép buộc tham dự và báo người chống đối cho nhân sự bỏ qua nguyên nhân gốc (thiếu thông tin và thiếu ủng hộ), thường làm tăng kháng cự."
    },
    {
      id: "B113", domain: "process", area: "integration", topic: "Tỷ suất sinh lời trên đầu tư (ROI)",
      q: {
        en: "A predictive project will cost 250,000 USD to complete. The business case expects net benefits of 100,000 USD per year for four years after delivery. Using simple (undiscounted) ROI over the four years, what is the expected return on investment?",
        vi: "Một dự án predictive tốn 250.000 USD để hoàn thành. Business case dự kiến lợi ích ròng 100.000 USD mỗi năm trong bốn năm sau khi bàn giao. Dùng ROI đơn giản (không chiết khấu) trong bốn năm, tỷ suất sinh lời trên đầu tư kỳ vọng là bao nhiêu?"
      },
      opts: [
        { en: "40%, because one year of net benefit of 100,000 divided by the 250,000 investment shows the return rate that the project delivers.", vi: "40%, vì lợi ích ròng một năm 100.000 chia cho vốn đầu tư 250.000 cho biết tỷ suất sinh lời mà dự án mang lại." },
        { en: "160%, because the total net benefit of 400,000 divided by the 250,000 investment expresses the full return gained from the project.", vi: "160%, vì tổng lợi ích ròng 400.000 chia cho vốn đầu tư 250.000 thể hiện toàn bộ mức sinh lời thu được từ dự án." },
        { en: "60%, because the total benefit of 400,000 less the 250,000 investment leaves 150,000, which is 60% of the investment.", vi: "60%, vì tổng lợi ích 400.000 trừ vốn đầu tư 250.000 còn 150.000, tương đương 60% vốn đầu tư." },
        { en: "15%, because spreading the investment evenly over four years leaves an average yearly gain of 37,500, which is 15% of the cost.", vi: "15%, vì phân bổ đều vốn đầu tư trong bốn năm thì lãi trung bình mỗi năm là 37.500, tức 15% chi phí." }
      ],
      a: 2,
      exp: "Đáp án đúng: ROI = (tổng lợi ích ròng - vốn đầu tư) / vốn đầu tư = (400.000 - 250.000) / 250.000 = 60%. Đáp án 40% chỉ lấy một năm lợi ích chia vốn, bỏ qua ba năm còn lại và không trừ vốn. Đáp án 160% chia tổng lợi ích cho vốn mà quên trừ vốn đầu tư, đó là tỷ lệ lợi ích trên chi phí chứ không phải ROI. Đáp án 15% là mức lãi trung bình hằng năm sau khi phân bổ vốn, không phải ROI cho cả bốn năm như đề yêu cầu."
    },
    {
      id: "B114", domain: "business", area: "integration", topic: "Áp dụng công cụ AI giữa dự án",
      q: {
        en: "Midway through a customer-portal project, a vendor releases an AI assistant that could automate about a third of the test-case writing and content drafting in the backlog. The team is excited, but the contract and data policy do not mention AI tools. What should the project manager do FIRST?",
        vi: "Giữa chừng một dự án cổng khách hàng, một nhà cung cấp phát hành trợ lý AI có thể tự động hóa khoảng một phần ba việc viết test case và soạn nội dung trong backlog. Nhóm rất hào hứng, nhưng hợp đồng và chính sách dữ liệu không nhắc đến công cụ AI. Quản lý dự án nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Adopt the tool immediately for all test and content work so the team banks the productivity gain and shortens the schedule before competitors do the same.", vi: "Áp dụng công cụ ngay cho mọi việc kiểm thử và nội dung để nhóm thu lợi năng suất và rút ngắn tiến độ trước khi đối thủ làm điều tương tự." },
        { en: "Ban the tool for the rest of the project, because anything not covered by the contract or data policy is too risky to use and could expose the team to blame.", vi: "Cấm công cụ trong suốt phần còn lại của dự án, vì bất cứ thứ gì không được hợp đồng hay chính sách dữ liệu đề cập đều quá rủi ro và có thể khiến nhóm bị quy trách nhiệm." },
        { en: "Ask the sponsor to cut the budget by a third now, since the AI assistant will make that portion of the work almost free and so the baseline should reflect it.", vi: "Đề nghị nhà tài trợ cắt ngân sách một phần ba ngay, vì trợ lý AI sẽ làm phần việc đó gần như miễn phí nên đường cơ sở phải phản ánh điều này." },
        { en: "Assess the tool's benefits, data-security and compliance risks with the sponsor, legal and security teams, then run a small pilot before changing plans.", vi: "Đánh giá lợi ích, rủi ro bảo mật dữ liệu và tuân thủ của công cụ cùng nhà tài trợ, bộ phận pháp lý và an ninh, rồi chạy thử nhỏ trước khi thay đổi kế hoạch." }
      ],
      a: 3,
      exp: "Đáp án đúng: thay đổi công nghệ từ môi trường bên ngoài cần được đánh giá cả cơ hội lẫn rủi ro (bảo mật dữ liệu, bản quyền, tuân thủ hợp đồng) với các bên có thẩm quyền, sau đó thử nghiệm quy mô nhỏ để có dữ liệu thật rồi mới đưa vào kế hoạch qua kiểm soát thay đổi. Áp dụng ngay cho toàn bộ công việc khi chưa rà soát chính sách dữ liệu có thể làm lộ thông tin khách hàng hoặc vi phạm hợp đồng. Cấm hẳn bỏ phí một cơ hội có thể mang lại giá trị và cũng không dựa trên phân tích. Cắt ngân sách một phần ba dựa trên lợi ích chưa kiểm chứng là sớm và làm hỏng đường cơ sở trước khi biết công cụ có hiệu quả hay không."
    },
    {
      id: "B115", domain: "business", area: "stakeholder", topic: "Đại diện người lao động và tự động hóa",
      q: {
        en: "A logistics company is introducing automated sorting equipment that will change the duties of 120 warehouse staff. The staff union has written to the project manager worried about job losses, and no one has yet met them. What should the project manager do?",
        vi: "Một công ty logistics đưa vào thiết bị phân loại tự động sẽ thay đổi công việc của 120 nhân viên kho. Công đoàn đã viết thư cho quản lý dự án lo ngại mất việc, và chưa ai gặp họ. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Wait until the equipment is installed and the final staffing decision has been made, then inform the union through human resources so that messages stay consistent across the company.", vi: "Chờ đến khi thiết bị được lắp đặt và quyết định nhân sự cuối cùng được đưa ra, rồi thông báo cho công đoàn qua phòng nhân sự để thông điệp thống nhất trong công ty." },
        { en: "Meet the union representatives early, listen to their concerns, and share the transition plan, retraining options and timeline within the limits agreed with the sponsor.", vi: "Gặp sớm đại diện công đoàn, lắng nghe lo ngại và chia sẻ kế hoạch chuyển đổi, phương án đào tạo lại và lộ trình trong giới hạn đã thống nhất với nhà tài trợ." },
        { en: "Send the union a detailed written reply that explains the business benefits of automation and the cost savings that the company expects to achieve each year.", vi: "Gửi cho công đoàn một thư trả lời bằng văn bản chi tiết giải thích lợi ích kinh doanh của tự động hóa và khoản tiết kiệm công ty kỳ vọng mỗi năm." },
        { en: "Tell the union that staffing is outside the project's scope and ask them to raise their concerns with senior management, since the project only installs equipment.", vi: "Nói với công đoàn rằng vấn đề nhân sự nằm ngoài phạm vi dự án và đề nghị họ nêu lo ngại với lãnh đạo cấp cao, vì dự án chỉ lắp đặt thiết bị." }
      ],
      a: 1,
      exp: "Đáp án đúng: công đoàn là bên liên quan có ảnh hưởng đến khả năng chấp nhận thay đổi; gặp sớm, lắng nghe và chia sẻ kế hoạch chuyển đổi (trong giới hạn đã thống nhất với nhà tài trợ) xây dựng niềm tin và giảm kháng cự. Chờ đến khi mọi thứ đã quyết xong khiến họ cảm thấy bị loại khỏi tiến trình và dễ dẫn đến phản ứng gay gắt. Chỉ gửi thư nhấn mạnh lợi ích doanh nghiệp là giao tiếp một chiều, không giải quyết nỗi lo việc làm. Đẩy sang lãnh đạo cấp cao vì cho rằng ngoài phạm vi là né tránh trách nhiệm gắn kết bên liên quan; PM vẫn phải phối hợp và chuyển tiếp đúng thông tin."
    },
    {
      id: "B116", domain: "business", area: "stakeholder", topic: "Làm việc với kiểm toán viên bên ngoài",
      q: {
        en: "An external auditor has announced a compliance audit of a project that processes payroll data for a public-sector client, starting in three weeks. Which TWO actions should the project manager take to work effectively with the auditor? (Choose TWO.)",
        vi: "Một kiểm toán viên bên ngoài thông báo sẽ kiểm toán tuân thủ một dự án xử lý dữ liệu lương cho khách hàng khu vực công, bắt đầu sau ba tuần. Quản lý dự án nên thực hiện HAI hành động nào để làm việc hiệu quả với kiểm toán viên? (Chọn HAI.)"
      },
      opts: [
        { en: "Remove draft documents and open defects from shared folders before the audit so that the auditor sees only finished and approved material.", vi: "Xóa tài liệu nháp và lỗi còn mở khỏi thư mục chung trước kiểm toán để kiểm toán viên chỉ thấy tài liệu đã hoàn thiện và được duyệt." },
        { en: "Postpone the audit until the current release is complete, because delivery milestones take priority over audit dates set by external parties.", vi: "Hoãn cuộc kiểm toán đến khi bản phát hành hiện tại hoàn tất, vì các cột mốc giao hàng được ưu tiên hơn ngày kiểm toán do bên ngoài ấn định." },
        { en: "Agree the audit scope, schedule and evidence needed with the auditor, and name one point of contact to coordinate the requests.", vi: "Thống nhất với kiểm toán viên phạm vi, lịch và bằng chứng cần cung cấp, đồng thời chỉ định một đầu mối để điều phối các yêu cầu." },
        { en: "Prepare the team to answer only the questions asked and avoid mentioning known gaps, so that findings are kept to a minimum.", vi: "Chuẩn bị nhóm chỉ trả lời đúng câu hỏi được hỏi và tránh nhắc đến các khoảng trống đã biết, để số phát hiện ở mức tối thiểu." },
        { en: "Gather current compliance evidence such as approvals, test records and access logs, and fix or document known gaps with action plans.", vi: "Thu thập bằng chứng tuân thủ hiện hành như phê duyệt, hồ sơ kiểm thử và nhật ký truy cập, đồng thời khắc phục hoặc ghi nhận các khoảng trống đã biết kèm kế hoạch hành động." }
      ],
      a: [2, 4],
      exp: "Đáp án đúng: thống nhất phạm vi, lịch, bằng chứng với kiểm toán viên và có một đầu mối điều phối giúp cuộc kiểm toán minh bạch, ít gián đoạn; còn chuẩn bị sẵn bằng chứng tuân thủ và xử lý hoặc ghi nhận khoảng trống cho thấy dự án chủ động và trung thực. Phải chọn đủ cả hai đáp án đúng mới được tính điểm. Dọn tài liệu nháp và lỗi để che giấu là che đậy thông tin, vi phạm chuẩn mực đạo đức nghề nghiệp. Hoãn kiểm toán vì cột mốc giao hàng là đặt lịch trình trên nghĩa vụ tuân thủ, và PM không có quyền tự hoãn. Chỉ trả lời câu hỏi và né tránh khoảng trống đã biết là cố ý giấu thông tin với kiểm toán viên, không trung thực và có thể gây hậu quả pháp lý nặng hơn."
    },
    {
      id: "B117", domain: "business", area: "risk", topic: "Gián đoạn chuỗi cung ứng linh kiện",
      q: {
        en: "A project building smart-meter gateways relies on one overseas supplier for a communications chip. News reports suggest new export restrictions could be imposed on that country within six months. What should the project manager do?",
        vi: "Một dự án chế tạo cổng giao tiếp cho công tơ thông minh phụ thuộc vào một nhà cung cấp nước ngoài duy nhất cho chip truyền thông. Các bản tin cho rằng quốc gia đó có thể bị áp dụng hạn chế xuất khẩu mới trong vòng sáu tháng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Place a large order for the chip immediately using the contingency reserve, since holding extra stock removes any chance of delay or price increases.", vi: "Đặt mua lượng lớn chip ngay bằng dự phòng rủi ro, vì giữ thêm tồn kho loại bỏ mọi khả năng trễ hạn hoặc tăng giá." },
        { en: "Wait for the restrictions to be announced officially, because a risk based on news reports is only speculation and cannot be entered in the register.", vi: "Chờ đến khi hạn chế được công bố chính thức, vì rủi ro dựa trên tin báo chỉ là suy đoán và không thể ghi vào sổ đăng ký." },
        { en: "Record the risk, assess its probability and impact, and plan responses such as qualifying a second source and setting a trigger date to review.", vi: "Ghi nhận rủi ro, đánh giá xác suất và tác động, rồi lập các phương án ứng phó như thẩm định nguồn cung thứ hai và đặt ngày kích hoạt để rà soát." },
        { en: "Redesign the gateway immediately around a different chip family and reset the schedule baseline, before anyone knows how likely the restrictions really are.", vi: "Thiết kế lại cổng giao tiếp ngay quanh một dòng chip khác và đặt lại đường cơ sở tiến độ, trước khi ai biết khả năng hạn chế xảy ra thực sự cao đến đâu." }
      ],
      a: 2,
      exp: "Đáp án đúng: sự kiện địa chính trị chưa xảy ra là rủi ro (risk) cần được ghi nhận, phân tích xác suất và tác động, rồi lập ứng phó hợp lý (ví dụ thẩm định nhà cung cấp thứ hai) kèm dấu hiệu kích hoạt để theo dõi. Mua dự trữ ngay bằng dự phòng khi chưa phân tích có thể tốn kém và dùng dự phòng sai mục đích; nó cũng không loại trừ hoàn toàn rủi ro. Chờ thông báo chính thức là bị động: rủi ro không cần chắc chắn mới được ghi nhận và khi xảy ra sẽ không còn thời gian ứng phó. Thiết kế lại và đặt lại đường cơ sở khi chưa biết khả năng xảy ra là hành động quá mức, bỏ qua phân tích và kiểm soát thay đổi."
    },
    {
      id: "B118", domain: "business", area: "risk", topic: "Quy định sắp ban hành như một rủi ro",
      q: {
        en: "A team is building a lending app in two-week sprints. The financial regulator has published a draft rule on automated credit decisions, with final approval expected in about nine months. What should the project manager do?",
        vi: "Một nhóm xây dựng ứng dụng cho vay theo sprint hai tuần. Cơ quan quản lý tài chính vừa công bố dự thảo quy định về quyết định tín dụng tự động, dự kiến được thông qua chính thức sau khoảng chín tháng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Add the draft rule to the risk register with an owner and review points, and have the Product Owner place compliance spikes in the backlog.", vi: "Đưa dự thảo vào sổ đăng ký rủi ro kèm người chịu trách nhiệm và các mốc rà soát, đồng thời để Product Owner đặt các spike về tuân thủ vào backlog." },
        { en: "Ignore the draft until it becomes law, because agile teams are built to respond to change and can add any needed work in a later sprint without penalty.", vi: "Bỏ qua dự thảo cho đến khi thành luật, vì các nhóm agile được xây dựng để đáp ứng thay đổi và có thể thêm việc cần thiết vào sprint sau mà không bị phạt." },
        { en: "Freeze development of the credit decision features until the final rule is published, to avoid building anything that may need rework later.", vi: "Đóng băng việc phát triển các tính năng quyết định tín dụng đến khi quy định cuối cùng được ban hành, để tránh làm gì có thể phải làm lại sau này." },
        { en: "Build the full set of controls from the draft text now, since compliance with any published draft is a legal obligation for lenders in this market.", vi: "Xây dựng ngay đầy đủ các biện pháp kiểm soát theo văn bản dự thảo, vì tuân thủ mọi dự thảo đã công bố là nghĩa vụ pháp lý của bên cho vay trên thị trường này." }
      ],
      a: 0,
      exp: "Đáp án đúng: quy định sắp ban hành là rủi ro bên ngoài có khả năng và thời điểm chưa chắc chắn, nên ghi vào sổ rủi ro với chủ rủi ro, dấu hiệu theo dõi (các mốc của dự thảo) và đưa việc tìm hiểu, thiết kế linh hoạt vào backlog để giảm chi phí khi quy định có hiệu lực. Bỏ qua cho đến khi thành luật là bị động, có thể dẫn đến làm lại lớn hoặc không kịp tuân thủ. Đóng băng tính năng cốt lõi là phản ứng quá mức, làm mất giá trị và thời gian trong chín tháng. Một dự thảo chưa phải nghĩa vụ pháp lý, nên xây đầy đủ kiểm soát theo văn bản có thể còn thay đổi là lãng phí."
    },
    {
      id: "B119", domain: "business", area: "procurement", topic: "Giấy phép mã nguồn mở",
      q: {
        en: "During a sprint review, a developer mentions that a third-party library in a commercial mobile app, which the company will distribute to customers, is licensed under a copyleft open-source licence. Nobody has reviewed the licence terms. What should the project manager do FIRST?",
        vi: "Trong một buổi sprint review, một lập trình viên nói rằng thư viện bên thứ ba trong ứng dụng di động thương mại mà công ty sẽ phân phối cho khách hàng được cấp phép theo giấy phép nguồn mở copyleft. Chưa ai xem xét điều khoản giấy phép. Quản lý dự án nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Pause further use of the library and ask legal or compliance staff to review the copyleft licence terms before deciding whether to keep or replace it.", vi: "Tạm dừng dùng thêm thư viện và nhờ bộ phận pháp lý hoặc tuân thủ xem xét điều khoản giấy phép copyleft trước khi quyết định giữ hay thay thế." },
        { en: "Keep the library because open-source software is free to use, and add a note about its licence to the product documentation for transparency.", vi: "Giữ thư viện vì phần mềm nguồn mở được dùng miễn phí, và ghi chú về giấy phép vào tài liệu sản phẩm để minh bạch." },
        { en: "Remove the library at once and rewrite its functions in-house, since any copyleft licence makes a commercial product impossible to release.", vi: "Gỡ thư viện ngay và tự viết lại các chức năng của nó, vì mọi giấy phép copyleft đều khiến sản phẩm thương mại không thể phát hành." },
        { en: "Wait until the release candidate is tested, then check the licence list with the customer if the library is found to cause any technical defects.", vi: "Chờ đến khi bản phát hành ứng viên được kiểm thử, rồi kiểm tra danh sách giấy phép với khách hàng nếu thư viện gây ra lỗi kỹ thuật nào đó." }
      ],
      a: 0,
      exp: "Đáp án đúng: nghĩa vụ của giấy phép copyleft (ví dụ phải công bố mã nguồn khi phân phối) là vấn đề pháp lý, nên cần tạm dừng mở rộng việc dùng và để pháp lý hoặc tuân thủ đánh giá trước khi chọn giữ, thay thế hoặc xin giấy phép thương mại. Giữ thư viện chỉ vì miễn phí nhầm lẫn giữa miễn phí và không có điều kiện; ghi chú tài liệu không đáp ứng nghĩa vụ giấy phép. Gỡ và viết lại ngay là kết luận vội vàng khi chưa biết điều khoản cụ thể có áp dụng hay không, và tốn công không cần thiết. Chờ đến khi kiểm thử xong rồi mới hỏi chỉ khi có lỗi kỹ thuật là bỏ qua rủi ro pháp lý, khi phát hiện sẽ rất tốn kém."
    },
    {
      id: "B120", domain: "business", area: "procurement", topic: "Vị trí lưu trữ dữ liệu của nhà cung cấp cloud",
      q: {
        en: "A project to host a citizen-services portal is about to sign with a cloud provider. The client's data protection law requires citizen records to stay on servers inside the country, but the draft contract lets the provider replicate data to any of its regions. What should the project manager do?",
        vi: "Một dự án lưu trữ cổng dịch vụ công dân sắp ký với một nhà cung cấp cloud. Luật bảo vệ dữ liệu của khách hàng yêu cầu hồ sơ công dân phải nằm trên máy chủ trong nước, nhưng dự thảo hợp đồng cho phép nhà cung cấp sao chép dữ liệu sang bất kỳ khu vực nào của họ. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Sign as drafted because the provider's standard terms are widely accepted and used by many public bodies, and check where the data is stored after go-live.", vi: "Ký theo dự thảo vì điều khoản chuẩn của nhà cung cấp được chấp nhận rộng rãi và nhiều cơ quan công dùng, và kiểm tra nơi lưu dữ liệu sau go-live." },
        { en: "Ask the technical team to encrypt all records before replication, since encryption removes the need to meet the data location requirement in law.", vi: "Yêu cầu nhóm kỹ thuật mã hóa mọi hồ sơ trước khi sao chép, vì mã hóa loại bỏ nhu cầu đáp ứng yêu cầu về vị trí dữ liệu trong luật." },
        { en: "Raise the gap with legal and procurement so the contract adds a data-location clause, audit rights and penalties for breach before it is signed.", vi: "Nêu khoảng trống với bộ phận pháp lý và mua sắm để hợp đồng bổ sung điều khoản vị trí dữ liệu, quyền kiểm toán và chế tài khi vi phạm trước khi ký." },
        { en: "Ask the provider for a verbal assurance that records will stay in the country, and note the assurance in the project issue log for reference.", vi: "Xin nhà cung cấp lời đảm bảo bằng miệng rằng hồ sơ sẽ ở trong nước, và ghi lời đảm bảo đó vào nhật ký vấn đề của dự án để tham chiếu." }
      ],
      a: 2,
      exp: "Đáp án đúng: yêu cầu pháp lý về vị trí lưu trữ dữ liệu phải được phản ánh thành điều khoản ràng buộc trong hợp đồng, kèm quyền kiểm toán và chế tài, trước khi ký, với sự tham gia của bộ phận pháp lý và mua sắm. Ký theo dự thảo rồi kiểm tra sau là chấp nhận rủi ro vi phạm pháp luật có chủ ý và khó sửa khi hợp đồng đã ký. Mã hóa là biện pháp bảo mật nhưng không thay thế yêu cầu về vị trí khi luật quy định rõ. Lời đảm bảo bằng miệng không có giá trị ràng buộc, nên không bảo vệ khách hàng khi có tranh chấp."
    },
    {
      id: "B121", domain: "business", area: "quality", topic: "Tiêu chuẩn bảo mật thanh toán trong kế hoạch chất lượng",
      q: {
        en: "A predictive project is building a card-payment checkout for a retailer. The contract states the system must meet the Payment Card Industry Data Security Standard (PCI DSS). While preparing the quality management plan, what should the project manager do?",
        vi: "Một dự án predictive xây dựng trang thanh toán thẻ cho một nhà bán lẻ. Hợp đồng quy định hệ thống phải đáp ứng Tiêu chuẩn bảo mật dữ liệu ngành thẻ thanh toán (PCI DSS). Khi lập kế hoạch quản lý chất lượng, quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Leave the standard out of the plan and rely on a final penetration test at the end of the project to show whether the system meets every requirement.", vi: "Không đưa tiêu chuẩn vào kế hoạch và dựa vào một cuộc kiểm thử xâm nhập cuối dự án để biết hệ thống có đáp ứng mọi yêu cầu hay không." },
        { en: "Translate the standard's requirements into quality criteria with verification steps and evidence gathered throughout the lifecycle, plus the assessor review.", vi: "Chuyển các yêu cầu của tiêu chuẩn thành tiêu chí chất lượng với các bước xác minh và bằng chứng thu thập suốt vòng đời, kèm đợt đánh giá của tổ chức thẩm định." },
        { en: "Treat PCI DSS as the hosting provider's responsibility and ask the retailer's own security team to check compliance once the build is finished and accepted.", vi: "Coi PCI DSS là trách nhiệm của nhà cung cấp hạ tầng và nhờ đội bảo mật của nhà bán lẻ kiểm tra tuân thủ sau khi bản dựng hoàn tất và được nghiệm thu." },
        { en: "Apply the company's usual quality checklist, since a standard that the whole industry already follows adds no requirements beyond normal good practice.", vi: "Áp dụng danh mục kiểm tra chất lượng thông thường của công ty, vì tiêu chuẩn mà cả ngành đã tuân theo không thêm yêu cầu nào ngoài thông lệ tốt." }
      ],
      a: 1,
      exp: "Đáp án đúng: tiêu chuẩn ngành bắt buộc theo hợp đồng phải được đưa vào kế hoạch chất lượng dưới dạng tiêu chí đo được, hoạt động xác minh và bằng chứng xuyên suốt vòng đời, để lỗi tuân thủ được phát hiện sớm khi còn rẻ để sửa. Chỉ dựa vào một lần kiểm thử xâm nhập cuối dự án là kiểm tra chất lượng bằng cách kiểm tra cuối cùng, phát hiện muộn và không đủ bằng chứng. Đẩy trách nhiệm cho nhà cung cấp hạ tầng hoặc đợi sau nghiệm thu mới kiểm tra làm mất cơ hội phòng ngừa, và dự án vẫn chịu nghĩa vụ hợp đồng. Danh mục chuẩn của công ty không bao phủ các yêu cầu đặc thù của PCI DSS."
    },
    {
      id: "B122", domain: "business", area: "quality", topic: "Tiêu chuẩn khả năng truy cập trong agile",
      q: {
        en: "A government team is building a public benefits website in sprints. A national accessibility regulation requires conformance with WCAG 2.1 AA before launch. So far accessibility checks have been left to one specialist who reviews pages once a month. What is the BEST way to build compliance into the work?",
        vi: "Một nhóm cơ quan nhà nước xây dựng website phúc lợi công theo các sprint. Quy định quốc gia về khả năng truy cập yêu cầu tuân thủ WCAG 2.1 AA trước khi ra mắt. Đến nay việc kiểm tra khả năng truy cập dồn cho một chuyên gia xem các trang mỗi tháng một lần. Cách tốt nhất để đưa tuân thủ vào công việc là gì?"
      },
      opts: [
        { en: "Add a hardening sprint just before launch where the specialist reviews every page and the team fixes all of the accessibility defects found in one large batch.", vi: "Thêm một sprint hoàn thiện ngay trước ra mắt để chuyên gia xem mọi trang và nhóm sửa toàn bộ lỗi khả năng truy cập tìm được trong một đợt lớn." },
        { en: "Ask the specialist to review pages weekly instead of monthly, and pass the defects to the Product Owner for prioritisation in a later sprint.", vi: "Đề nghị chuyên gia xem các trang hằng tuần thay vì hằng tháng, và chuyển lỗi cho Product Owner để ưu tiên trong sprint sau." },
        { en: "Request a waiver from the regulator for the launch date, then fix accessibility defects gradually over the first year, with a public log of known issues.", vi: "Xin cơ quan quản lý miễn trừ cho ngày ra mắt, rồi sửa dần lỗi khả năng truy cập trong năm đầu, kèm nhật ký công khai các vấn đề đã biết." },
        { en: "Add accessibility criteria and automated checks to the Definition of Done, and train developers to test with assistive tools in every sprint.", vi: "Đưa tiêu chí và kiểm tra tự động về khả năng truy cập vào Definition of Done, và đào tạo lập trình viên kiểm thử bằng công cụ hỗ trợ ở mọi sprint." }
      ],
      a: 3,
      exp: "Đáp án đúng: trong agile, chất lượng và tuân thủ phải được xây dựng ngay từ đầu bằng cách đưa tiêu chí vào Definition of Done, kiểm tra tự động và nâng kỹ năng của cả nhóm, nên mỗi tăng trưởng đều đã đạt chuẩn quy định. Dồn vào sprint hoàn thiện trước ra mắt làm lỗi tích tụ, sửa muộn tốn kém và rủi ro trễ ngày bắt buộc. Tăng tần suất kiểm tra của một chuyên gia vẫn là phát hiện sau và đẩy lỗi vào backlog như hạng mục có thể bị ưu tiên thấp. Xin miễn trừ rồi sửa dần trong năm đầu là chủ động chấp nhận không tuân thủ khi chưa có cơ sở được miễn, gây rủi ro pháp lý và tổn hại người dùng."
    },
    {
      id: "B123", domain: "business", area: "cost", topic: "Chi phí tuân thủ phát sinh do quy định mới",
      q: {
        en: "A predictive project to upgrade a retail chain's reporting system is 60% complete. A new carbon-reporting rule now requires extra data fields and an annual external check, which the team estimates will add 40,000 USD. The approved budget has no allowance for it. What should the project manager do NEXT?",
        vi: "Một dự án predictive nâng cấp hệ thống báo cáo của chuỗi bán lẻ đã hoàn thành 60%. Một quy định báo cáo carbon mới nay yêu cầu thêm trường dữ liệu và kiểm tra bên ngoài hằng năm, nhóm ước tính sẽ tăng 40.000 USD. Ngân sách đã duyệt không có khoản dành cho việc này. Quản lý dự án nên làm gì TIẾP THEO?"
      },
      opts: [
        { en: "Absorb the cost by quietly reducing testing effort on other features, so the approved budget and baseline are not affected and no approval is needed.", vi: "Hấp thụ chi phí bằng cách lặng lẽ giảm công sức kiểm thử các tính năng khác, để ngân sách và đường cơ sở đã duyệt không bị ảnh hưởng và không cần phê duyệt." },
        { en: "Draw the 40,000 from the management reserve without a formal request, since regulatory changes are exactly what that reserve is meant to cover.", vi: "Rút 40.000 từ dự phòng quản lý mà không cần yêu cầu chính thức, vì thay đổi quy định đúng là thứ khoản dự phòng đó dùng để chi trả." },
        { en: "Analyse the scope, schedule and cost impact, then submit a change request so the sponsor or change board can approve funding and re-baseline.", vi: "Phân tích tác động về phạm vi, tiến độ và chi phí, rồi nộp yêu cầu thay đổi để nhà tài trợ hoặc hội đồng thay đổi duyệt kinh phí và thiết lập lại đường cơ sở." },
        { en: "Tell the sponsor the new rule is outside the approved scope and refuse any extra work until a new project is chartered for compliance.", vi: "Báo nhà tài trợ rằng quy định mới nằm ngoài phạm vi đã duyệt và từ chối mọi việc thêm cho đến khi lập dự án mới về tuân thủ." }
      ],
      a: 2,
      exp: "Đáp án đúng: thay đổi quy định ngoài môi trường buộc phải đưa vào dự án, nên PM phân tích tác động toàn diện rồi gửi yêu cầu thay đổi qua kiểm soát thay đổi tích hợp để người có thẩm quyền duyệt kinh phí và cập nhật đường cơ sở. Lặng lẽ cắt kiểm thử để né phê duyệt làm giảm chất lượng và thiếu minh bạch. Dự phòng quản lý chỉ được dùng khi có phê duyệt theo quy trình, không tự rút ra. Từ chối làm tới khi có dự án mới là cứng nhắc, bỏ qua nghĩa vụ tuân thủ bắt buộc và rủi ro bị phạt khi đến hạn."
    },
    {
      id: "B124", domain: "process", area: "cost", topic: "Điểm hòa vốn của tính năng đăng ký",
      q: {
        en: "A company will spend 480,000 USD developing a subscription feature. Each subscriber pays 80 USD per year and costs 48 USD per year to serve, with no other costs. How many subscriber-years are needed to break even on the development spend?",
        vi: "Một công ty sẽ chi 480.000 USD để phát triển tính năng đăng ký. Mỗi thuê bao trả 80 USD mỗi năm và tốn 48 USD mỗi năm để phục vụ, không có chi phí nào khác. Cần bao nhiêu thuê bao-năm để hòa vốn khoản chi phát triển?"
      },
      opts: [
        { en: "6,000, because the 480,000 divided by the 80 USD annual price shows how many paying subscribers are needed to cover the spend.", vi: "6.000, vì 480.000 chia cho giá 80 USD mỗi năm cho biết cần bao nhiêu thuê bao trả tiền để bù khoản chi." },
        { en: "10,000, because the 480,000 divided by the 48 USD yearly cost of serving each subscriber gives the break-even volume.", vi: "10.000, vì 480.000 chia cho chi phí phục vụ 48 USD mỗi thuê bao mỗi năm cho ra khối lượng hòa vốn." },
        { en: "20,000, because dividing 480,000 by 24 USD, half of the serving cost, adjusts for subscribers who leave within the first year.", vi: "20.000, vì chia 480.000 cho 24 USD, bằng một nửa chi phí phục vụ, đã điều chỉnh cho các thuê bao rời đi trong năm đầu." },
        { en: "15,000, because each subscriber-year contributes 80 minus 48, or 32 USD, and 480,000 divided by 32 gives 15,000.", vi: "15.000, vì mỗi thuê bao-năm đóng góp 80 trừ 48, tức 32 USD, và 480.000 chia 32 bằng 15.000." }
      ],
      a: 3,
      exp: "Đáp án đúng: điểm hòa vốn = chi phí cố định / đóng góp biên trên mỗi đơn vị = 480.000 / (80 - 48) = 480.000 / 32 = 15.000 thuê bao-năm. Đáp án 6.000 chia cho giá bán mà quên trừ chi phí phục vụ, nên đánh giá quá thấp số thuê bao cần có. Đáp án 10.000 chia cho chi phí phục vụ, một con số không liên quan đến phần còn lại để bù chi phí phát triển. Đáp án 20.000 dùng con số 24 không có cơ sở trong dữ liệu đề bài."
    },
    {
      id: "B125", domain: "business", area: "scope", topic: "Phản ứng của backlog trước động thái của đối thủ",
      q: {
        en: "A team is building a mobile banking app using a prioritised product backlog. A competitor suddenly launches instant cross-border transfers, and customer surveys show it is attracting the team's target segment. Which TWO actions should the project manager support to respond to this external change? (Choose TWO.)",
        vi: "Một nhóm xây dựng ứng dụng ngân hàng di động với product backlog được ưu tiên. Một đối thủ đột ngột tung chuyển tiền quốc tế tức thời, và khảo sát khách hàng cho thấy đối thủ đang thu hút nhóm khách hàng mục tiêu của nhóm. Quản lý dự án nên hỗ trợ HAI hành động nào để ứng phó với thay đổi bên ngoài này? (Chọn HAI.)"
      },
      opts: [
        { en: "Help the Product Owner analyse the competitor's offer and customer data, and reassess the value and order of backlog items accordingly.", vi: "Giúp Product Owner phân tích sản phẩm của đối thủ và dữ liệu khách hàng, rồi đánh giá lại giá trị và thứ tự các hạng mục backlog." },
        { en: "Add the competitor's full feature set to the current sprint backlog right away so the team keeps up, then adjust the release date later.", vi: "Thêm ngay toàn bộ bộ tính năng của đối thủ vào backlog sprint hiện tại để nhóm theo kịp, rồi điều chỉnh ngày phát hành sau." },
        { en: "Consider options such as a lean version of an equivalent feature and discuss the trade-offs and release plan with the sponsor and stakeholders.", vi: "Cân nhắc các phương án như bản tinh gọn của tính năng tương đương và thảo luận đánh đổi cùng kế hoạch phát hành với nhà tài trợ và các bên liên quan." },
        { en: "Continue with the existing release plan unchanged, since market changes outside the project are the business's concern and not the project manager's.", vi: "Tiếp tục kế hoạch phát hành hiện tại không đổi, vì thay đổi thị trường bên ngoài là việc của doanh nghiệp chứ không phải của quản lý dự án." },
        { en: "Ask the team to estimate and commit to the competitor's feature across all future sprints before deciding whether it fits the strategy.", vi: "Yêu cầu nhóm ước tính và cam kết làm tính năng của đối thủ trong mọi sprint tương lai trước khi quyết định nó có phù hợp chiến lược hay không." }
      ],
      a: [0, 2],
      exp: "Đáp án đúng: thay đổi thị trường cần được phân tích bằng dữ liệu để đánh giá lại giá trị và thứ tự backlog cùng Product Owner, và cần cân nhắc các phương án như bản tinh gọn, thảo luận đánh đổi và kế hoạch phát hành với nhà tài trợ và bên liên quan. Phải chọn đủ cả hai đáp án đúng mới được tính điểm. Nhét toàn bộ tính năng của đối thủ vào sprint hiện tại phá vỡ cam kết sprint và không xét giá trị thật sự. Giữ nguyên kế hoạch vì thị trường là việc của doanh nghiệp là thờ ơ: PM phải giúp dự án thích ứng với môi trường bên ngoài. Cam kết làm tính năng cho mọi sprint tương lai trước khi xác định phù hợp chiến lược là đảo ngược thứ tự: phải phân tích rồi mới cam kết."
    },
    {
      id: "B126", domain: "business", area: "schedule", topic: "Lập lịch lùi từ ngày hiệu lực của quy định",
      q: {
        en: "A new electronic-invoicing rule takes effect on 1 July, and businesses that are not compliant by then face fines. A project to adapt an accounting platform needs a certification from the tax authority, which usually takes 8 to 12 weeks. How should the project manager schedule the work?",
        vi: "Một quy định hóa đơn điện tử mới có hiệu lực từ ngày 1 tháng 7, doanh nghiệp chưa tuân thủ đến lúc đó sẽ bị phạt. Dự án điều chỉnh nền tảng kế toán cần chứng nhận từ cơ quan thuế, thường mất từ 8 đến 12 tuần. Quản lý dự án nên lập lịch công việc như thế nào?"
      },
      opts: [
        { en: "Plan backward from the effective date, include the authority's certification as an external dependency with its longer duration, and build in buffer.", vi: "Lập lịch lùi từ ngày hiệu lực, đưa chứng nhận của cơ quan thuế vào như phụ thuộc bên ngoài với thời lượng dài hơn, và dự trữ thời gian đệm." },
        { en: "Plan forward from the start date using the 8-week figure for certification, since the shortest duration keeps the schedule lean and gives the sponsor early confidence.", vi: "Lập lịch tiến từ ngày bắt đầu dùng con số 8 tuần cho chứng nhận, vì thời lượng ngắn nhất giữ tiến độ gọn và tạo niềm tin sớm cho nhà tài trợ." },
        { en: "Schedule the certification submission for the final week and ask the authority to speed up its review, citing the legal deadline and fines.", vi: "Lên lịch nộp hồ sơ chứng nhận vào tuần cuối và đề nghị cơ quan thuế đẩy nhanh việc xét duyệt, viện dẫn thời hạn pháp lý và mức phạt." },
        { en: "Treat the certification period as float and leave it out of the schedule, since the team does no work while the authority reviews.", vi: "Coi thời gian chứng nhận là float và loại khỏi tiến độ, vì nhóm không làm việc trong lúc cơ quan thuế xét duyệt." }
      ],
      a: 0,
      exp: "Đáp án đúng: khi có ngày bắt buộc cố định, lập lịch lùi từ ngày hiệu lực, coi thời gian chờ chứng nhận là phụ thuộc bên ngoài (external dependency) với giá trị thận trọng (12 tuần) và có đệm, sẽ cho thấy ngày bắt đầu và nộp hồ sơ muộn nhất. Dùng 8 tuần tối ưu hóa cho trường hợp tốt nhất và dễ trễ ngày có hiệu lực. Nộp ở tuần cuối rồi xin đẩy nhanh là dựa vào việc bên ngoài làm theo ý mình, không có cơ sở. Coi thời gian chờ là float và bỏ khỏi lịch làm mất đi một đường găng thật sự vì không có chứng nhận thì không thể vận hành."
    },
    {
      id: "B127", domain: "business", area: "resource", topic: "Ma trận mạnh: giành nhân sự với phòng ban",
      q: {
        en: "In a strong matrix organisation, a project manager finds that the engineering department's functional manager keeps reassigning two key engineers to routine operations work, putting the project's critical path at risk. What should the project manager do FIRST?",
        vi: "Trong tổ chức ma trận mạnh, quản lý dự án phát hiện trưởng phòng kỹ thuật liên tục điều hai kỹ sư chủ chốt sang công việc vận hành thường nhật, đe dọa đường găng của dự án. Quản lý dự án nên làm gì TRƯỚC TIÊN?"
      },
      opts: [
        { en: "Tell the engineers to refuse any reassignment and report only to the project manager, because the project is more important than operations work.", vi: "Bảo các kỹ sư từ chối mọi lần điều chuyển và chỉ báo cáo cho quản lý dự án, vì dự án quan trọng hơn công việc vận hành." },
        { en: "Meet the functional manager to review the resource agreement, show the schedule impact, and negotiate a firm commitment for the engineers' time.", vi: "Gặp trưởng phòng để rà soát thỏa thuận nguồn lực, chỉ ra tác động đến tiến độ và thương lượng cam kết chắc chắn về thời gian của các kỹ sư." },
        { en: "Escalate the matter to the steering committee and ask for the functional manager to be removed from all decisions about project staff, since this is a governance issue.", vi: "Leo thang lên ban chỉ đạo và đề nghị loại trưởng phòng khỏi mọi quyết định về nhân sự dự án, vì đây là vấn đề quản trị." },
        { en: "Replace the two engineers with contractors paid from the project budget and tell the functional manager only after the contracts are signed.", vi: "Thay hai kỹ sư bằng nhà thầu trả từ ngân sách dự án và chỉ báo cho trưởng phòng sau khi hợp đồng đã ký." }
      ],
      a: 1,
      exp: "Đáp án đúng: trong cấu trúc ma trận, quyền kiểm soát nhân sự được chia sẻ nên bước đầu tiên là làm việc trực tiếp với trưởng phòng chức năng, dựa vào thỏa thuận nguồn lực và dữ liệu tác động lên đường găng để thương lượng cam kết rõ ràng. Bảo kỹ sư từ chối chỉ đạo của trưởng phòng làm hỏng quan hệ và đặt họ vào thế khó. Leo thang lên ban chỉ đạo và đòi loại trưởng phòng là quá sớm khi chưa thương lượng, và vượt quá yêu cầu của vấn đề. Thuê nhà thầu bằng ngân sách dự án mà không hỏi trưởng phòng hay nhà tài trợ là hành động ngoài thẩm quyền và bỏ qua kiểm soát chi phí."
    },
    {
      id: "B128", domain: "business", area: "communications", topic: "Thông điệp thay đổi theo từng nhóm đối tượng",
      q: {
        en: "A hybrid project is replacing a company's customer-relationship software. Sales staff mainly worry about extra data entry, while finance staff worry about changes to monthly reporting. The change communication so far has been a single generic announcement. What should the project manager do?",
        vi: "Một dự án lai (hybrid) thay phần mềm quản lý quan hệ khách hàng của công ty. Nhân viên kinh doanh chủ yếu lo việc nhập liệu tăng thêm, còn nhân viên tài chính lo thay đổi báo cáo hằng tháng. Truyền thông thay đổi đến nay chỉ là một thông báo chung chung. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Segment the audiences and tailor messages, channels and timing to each group's concerns and to what the change means for their own daily work.", vi: "Phân nhóm đối tượng và điều chỉnh thông điệp, kênh, thời điểm theo mối quan tâm của từng nhóm và theo ý nghĩa của thay đổi đối với công việc hằng ngày của chính họ." },
        { en: "Send the same announcement again more often, since repetition is the most reliable way to make sure the message is understood by every group.", vi: "Gửi lại cùng thông báo thường xuyên hơn, vì lặp lại là cách đáng tin cậy nhất để bảo đảm mọi nhóm hiểu thông điệp." },
        { en: "Let department heads decide what to tell their own staff, because they know their teams and their needs better than the project team does.", vi: "Để các trưởng phòng tự quyết định nói gì với nhân viên của mình, vì họ hiểu nhóm và nhu cầu của nhóm hơn nhóm dự án." },
        { en: "Focus on the sales team first as the largest group, and communicate with finance only when the system is almost ready for use in production.", vi: "Tập trung vào nhóm kinh doanh trước vì là nhóm lớn nhất, và chỉ truyền thông với tài chính khi hệ thống gần sẵn sàng đưa vào sử dụng." }
      ],
      a: 0,
      exp: "Đáp án đúng: truyền thông thay đổi hiệu quả cần phân nhóm đối tượng và trả lời câu hỏi mỗi nhóm quan tâm nhất (thay đổi này ảnh hưởng đến tôi thế nào), với kênh và thời điểm phù hợp. Gửi lại cùng một thông báo chung chỉ làm tăng khối lượng chứ không giải quyết mối lo cụ thể. Để từng trưởng phòng tự quyết định tạo ra thông điệp không nhất quán, mất kiểm soát nội dung và tiến độ. Truyền thông với tài chính chỉ khi gần xong là quá muộn, họ sẽ phản kháng vì không có thời gian chuẩn bị thay đổi báo cáo."
    },
    {
      id: "B129", domain: "people", area: "communications", topic: "Báo cáo lợi ích cho ban chỉ đạo",
      q: {
        en: "Six months after go-live of a new self-service portal, the steering committee asks the project manager for a benefits update. The business case targeted a 25% drop in call-centre volume. The current report lists features delivered and tickets closed. What should the project manager do?",
        vi: "Sáu tháng sau go-live cổng tự phục vụ mới, ban chỉ đạo yêu cầu quản lý dự án cập nhật về lợi ích. Business case đặt mục tiêu giảm 25% lượng cuộc gọi tổng đài. Báo cáo hiện tại liệt kê tính năng đã giao và phiếu đã đóng. Quản lý dự án nên làm gì?"
      },
      opts: [
        { en: "Expand the feature list with more detail on each delivered item, since stakeholders judge a project by what has been built.", vi: "Mở rộng danh sách tính năng với nhiều chi tiết hơn cho từng hạng mục đã giao, vì các bên liên quan đánh giá dự án qua những gì đã được xây dựng." },
        { en: "Report call volume against the baseline and target, show the trend and likely causes, and propose actions to close any gap.", vi: "Báo cáo lượng cuộc gọi so với mức cơ sở và mục tiêu, nêu xu hướng và nguyên nhân khả dĩ, và đề xuất hành động để thu hẹp khoảng cách." },
        { en: "Wait for the final twelve-month figures so the committee sees complete results and the project is not judged on early data.", vi: "Chờ số liệu mười hai tháng đầy đủ để ban chỉ đạo thấy kết quả hoàn chỉnh và dự án không bị đánh giá trên dữ liệu sớm." },
        { en: "Present the original business case again to remind the committee why the project was approved and how large the benefit was expected to be.", vi: "Trình bày lại business case ban đầu để nhắc ban chỉ đạo vì sao dự án được duyệt và lợi ích được kỳ vọng lớn đến mức nào." }
      ],
      a: 1,
      exp: "Đáp án đúng: ban chỉ đạo quan tâm đến kết quả và giá trị (outcome), nên báo cáo phải so chỉ số lợi ích thực tế với mức cơ sở và mục tiêu, nêu xu hướng, nguyên nhân và hành động điều chỉnh. Liệt kê tính năng và phiếu đã đóng chỉ đo đầu ra (output) mà không trả lời câu hỏi lợi ích có đạt hay không. Chờ đến đủ mười hai tháng làm mất cơ hội điều chỉnh sớm và che khuất tình hình khi ban chỉ đạo đang cần thông tin. Nhắc lại business case ban đầu chỉ là kỳ vọng, không cung cấp số liệu thực hiện."
    }
];
