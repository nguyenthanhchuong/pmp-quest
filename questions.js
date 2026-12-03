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
      { en: "Choose the approach yourself and instruct both developers to follow it.", vi: "Tự chọn một cách tiếp cận và yêu cầu cả hai làm theo." },
      { en: "Bring both together and facilitate a problem-solving discussion based on project goals and facts.", vi: "Họp cả hai, điều phối thảo luận giải quyết vấn đề dựa trên mục tiêu dự án và dữ kiện." },
      { en: "Escalate the disagreement to the sponsor for a decision.", vi: "Chuyển mâu thuẫn lên nhà tài trợ để quyết định." },
      { en: "Ask each developer to give up half of their approach so both are equally unhappy.", vi: "Yêu cầu mỗi người bỏ một nửa cách của mình để cả hai cùng chịu thiệt." }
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
      { en: "Tell her to find a workaround on her own and report back.", vi: "Bảo cô tự tìm cách xoay xở rồi báo lại." },
      { en: "Record it in the risk register and review it next month.", vi: "Ghi vào sổ rủi ro và xem lại vào tháng sau." },
      { en: "Wait for the retrospective and discuss it there.", vi: "Chờ đến buổi retrospective rồi mới thảo luận." }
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
      { en: "Send the executive more detailed weekly status reports.", vi: "Gửi cho vị lãnh đạo thêm báo cáo tình hình chi tiết hằng tuần." },
      { en: "Reduce the executive's access to project information to avoid further criticism.", vi: "Hạn chế quyền xem thông tin dự án của vị lãnh đạo để tránh bị chỉ trích thêm." },
      { en: "Meet the executive privately to understand the concerns, then update the stakeholder engagement plan.", vi: "Gặp riêng vị lãnh đạo để hiểu mối lo ngại, sau đó cập nhật kế hoạch gắn kết bên liên quan." },
      { en: "Ask the sponsor to remove the executive from the stakeholder list.", vi: "Đề nghị nhà tài trợ loại vị lãnh đạo khỏi danh sách bên liên quan." }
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
      { en: "Forming: give detailed direction and assign every task.", vi: "Forming: chỉ dẫn chi tiết và giao từng việc." },
      { en: "Storming: coach the team, clarify roles, and reinforce ground rules.", vi: "Storming: huấn luyện nhóm, làm rõ vai trò và củng cố quy tắc làm việc." },
      { en: "Performing: delegate fully and step back.", vi: "Performing: ủy quyền hoàn toàn và lùi lại." },
      { en: "Adjourning: begin transition activities.", vi: "Adjourning: bắt đầu các việc chuyển giao." }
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
      { en: "Require everyone to join daily meetings at the project manager's local time.", vi: "Yêu cầu mọi người dự họp hằng ngày theo giờ địa phương của PM." },
      { en: "Move all communication to email and require read receipts.", vi: "Chuyển toàn bộ trao đổi sang email và bắt buộc xác nhận đã đọc." },
      { en: "Update the team charter with communication norms (channels, response times, overlap hours) and use video calls for complex topics.", vi: "Cập nhật team charter với quy ước giao tiếp (kênh, thời gian phản hồi, khung giờ chồng lấn) và dùng video cho vấn đề phức tạp." },
      { en: "Ask team members to resolve misunderstandings among themselves.", vi: "Yêu cầu các thành viên tự giải quyết hiểu lầm với nhau." }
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
      { en: "Start the formal disciplinary process.", vi: "Bắt đầu quy trình kỷ luật chính thức." },
      { en: "Quietly reassign the member's tasks to others.", vi: "Lặng lẽ chuyển công việc của người đó cho người khác." },
      { en: "Meet privately with the team member to understand the cause and offer support.", vi: "Gặp riêng thành viên để tìm hiểu nguyên nhân và đề nghị hỗ trợ." },
      { en: "Report the performance problem to the functional manager.", vi: "Báo cáo vấn đề hiệu suất cho quản lý chức năng." }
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
      { en: "Assign tasks according to each person's job title.", vi: "Giao việc theo chức danh của từng người." },
      { en: "Encourage the team to select tasks from the backlog themselves during iteration planning, and coach as needed.", vi: "Khuyến khích nhóm tự chọn việc từ backlog khi lập kế hoạch vòng lặp, và huấn luyện khi cần." },
      { en: "Ask the product owner to assign the tasks.", vi: "Nhờ Product Owner giao việc." },
      { en: "Refuse and tell the team the project manager should not be involved at all.", vi: "Từ chối và nói rằng PM không nên tham gia gì cả." }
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
      { en: "Accept the decision and update the schedule.", vi: "Chấp nhận quyết định và cập nhật tiến độ." },
      { en: "Escalate immediately to the CEO.", vi: "Leo thang ngay lên tổng giám đốc." },
      { en: "Meet the functional manager, show the impact on schedule and cost with data, and negotiate an alternative such as partial allocation or a replacement.", vi: "Gặp quản lý chức năng, trình bày tác động đến tiến độ và chi phí bằng dữ liệu, và thương lượng phương án khác như phân bổ một phần hoặc người thay thế." },
      { en: "Keep the engineer on the project without telling the manager.", vi: "Giữ kỹ sư lại dự án mà không báo cho quản lý." }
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
      { en: "Assume the team will learn on the job without changing the plan.", vi: "Giả định nhóm sẽ vừa làm vừa học mà không đổi kế hoạch." },
      { en: "Assess the skill gap, arrange training or mentoring, and update the resource plan and schedule.", vi: "Đánh giá khoảng trống kỹ năng, sắp xếp đào tạo hoặc kèm cặp, và cập nhật kế hoạch nguồn lực và tiến độ." },
      { en: "Replace the whole team with external contractors.", vi: "Thay toàn bộ nhóm bằng nhà thầu bên ngoài." },
      { en: "Remove the technology from the scope without consulting stakeholders.", vi: "Bỏ công nghệ đó khỏi phạm vi mà không hỏi các bên liên quan." }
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
      { en: "Let the team continue; quiet members will speak up when ready.", vi: "Cứ để vậy; người trầm lặng sẽ lên tiếng khi sẵn sàng." },
      { en: "Exclude the loud members from the meetings.", vi: "Loại những người nói to khỏi cuộc họp." },
      { en: "Make all decisions yourself to avoid conflict.", vi: "Tự quyết mọi việc để tránh xung đột." },
      { en: "Set meeting ground rules and use structured techniques such as round-robin or anonymous input to gather every member's view.", vi: "Đặt quy tắc họp và dùng kỹ thuật có cấu trúc như lần lượt từng người hoặc góp ý ẩn danh để thu ý kiến của mọi thành viên." }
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
      { en: "Stop holding retrospectives since they are not effective.", vi: "Ngừng tổ chức retrospective vì không hiệu quả." },
      { en: "Tell the team to stop complaining.", vi: "Bảo nhóm đừng than phiền nữa." },
      { en: "Turn the top issue into a concrete improvement action with an owner, add it to the backlog, and review it at the next retrospective.", vi: "Biến vấn đề hàng đầu thành hành động cải tiến cụ thể có người phụ trách, đưa vào backlog và kiểm tra lại ở retrospective sau." },
      { en: "Record the issue in the lessons learned register and wait until project closure.", vi: "Ghi vào sổ bài học kinh nghiệm và chờ đến khi đóng dự án." }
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
      { en: "Quietly replace the code and say nothing since the issue is fixed.", vi: "Lặng lẽ thay mã và không nói gì vì đã khắc phục xong." },
      { en: "Wait to see whether the customer notices.", vi: "Chờ xem khách hàng có phát hiện không." },
      { en: "Report it per organizational policy (legal or compliance and the sponsor), remove or properly license the code, and document the lesson.", vi: "Báo cáo theo chính sách tổ chức (pháp chế hoặc tuân thủ và nhà tài trợ), gỡ hoặc mua giấy phép cho mã đó, và ghi nhận bài học." },
      { en: "Ask the team member to keep it confidential.", vi: "Yêu cầu thành viên đó giữ bí mật." }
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
      { en: "Continue the overtime and add a bonus at the end of the project.", vi: "Tiếp tục làm thêm giờ và thưởng khi dự án kết thúc." },
      { en: "Review the workload with the sponsor and adjust scope, schedule, or resources to stop sustained overtime.", vi: "Cùng nhà tài trợ xem lại khối lượng công việc và điều chỉnh phạm vi, tiến độ hoặc nguồn lực để chấm dứt làm thêm giờ kéo dài." },
      { en: "Replace the team members with the lowest morale.", vi: "Thay những thành viên có tinh thần thấp nhất." },
      { en: "Reduce testing to catch up on schedule.", vi: "Cắt giảm kiểm thử để bắt kịp tiến độ." }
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
      { en: "Refuse because the feature is not in the scope baseline.", vi: "Từ chối vì tính năng không có trong đường cơ sở phạm vi." },
      { en: "Thank the customer, assess the impact, and submit it through integrated change control.", vi: "Cảm ơn khách hàng, đánh giá tác động và đưa vào quy trình kiểm soát thay đổi tích hợp." },
      { en: "Ask the sponsor to approve it informally by phone.", vi: "Nhờ nhà tài trợ đồng ý không chính thức qua điện thoại." }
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
      { en: "The Scrum Master", vi: "Scrum Master" },
      { en: "The Product Owner, after considering the developers' input", vi: "Product Owner, sau khi cân nhắc ý kiến của nhóm phát triển" },
      { en: "The developers", vi: "Nhóm phát triển" },
      { en: "The project sponsor", vi: "Nhà tài trợ dự án" }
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
      { en: "Ask the team to stop and deliver only what is in the approved scope; any addition must go through change control.", vi: "Yêu cầu nhóm dừng lại và chỉ giao những gì trong phạm vi đã duyệt; mọi bổ sung phải qua kiểm soát thay đổi." },
      { en: "Allow it because it increases customer satisfaction.", vi: "Cho phép vì làm tăng sự hài lòng của khách hàng." },
      { en: "Allow it as long as the extra work stays within the existing budget.", vi: "Cho phép miễn là công việc thêm nằm trong ngân sách hiện có." },
      { en: "Hide the extra features until the final demonstration.", vi: "Giấu các tính năng thêm cho đến buổi demo cuối." }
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
      { en: "Skip closure activities because the project is incomplete.", vi: "Bỏ qua các hoạt động đóng dự án vì dự án chưa hoàn thành." },
      { en: "Perform closure: document the reason for termination and lessons learned, archive records, and release resources.", vi: "Thực hiện đóng dự án: ghi nhận lý do chấm dứt và bài học kinh nghiệm, lưu trữ hồ sơ và giải phóng nguồn lực." },
      { en: "Continue work informally until funding returns.", vi: "Tiếp tục làm không chính thức cho đến khi có lại kinh phí." },
      { en: "Hand all deliverables to the customer without documentation.", vi: "Bàn giao mọi sản phẩm cho khách hàng mà không có tài liệu." }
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
      { en: "Add the event as a brand-new risk and analyze it from scratch.", vi: "Thêm sự kiện như một rủi ro hoàn toàn mới và phân tích lại từ đầu." },
      { en: "Ask the sponsor to release the management reserve before doing anything.", vi: "Xin nhà tài trợ giải ngân quỹ quản lý trước khi làm gì khác." },
      { en: "Wait for the next scheduled risk review meeting.", vi: "Chờ buổi rà soát rủi ro định kỳ tiếp theo." }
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
      { en: "Assess the impact on scope, schedule, and cost, identify the compliance requirements, and raise a change request.", vi: "Đánh giá tác động đến phạm vi, tiến độ, chi phí, xác định yêu cầu tuân thủ và lập yêu cầu thay đổi." },
      { en: "Ignore it until after go-live.", vi: "Bỏ qua cho đến sau khi vận hành." },
      { en: "Tell the customer that compliance is their responsibility alone.", vi: "Nói với khách hàng rằng tuân thủ hoàn toàn là trách nhiệm của họ." },
      { en: "Delay the compliance work until the final phase.", vi: "Dời việc tuân thủ đến giai đoạn cuối." }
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
      { en: "Continue as planned, because the project is meeting schedule and cost.", vi: "Tiếp tục như kế hoạch vì dự án đang đạt tiến độ và chi phí." },
      { en: "Report the situation to the sponsor and recommend reassessing the business case to decide whether to continue, change, or terminate.", vi: "Báo cáo tình hình cho nhà tài trợ và đề xuất đánh giá lại business case để quyết định tiếp tục, thay đổi hay chấm dứt." },
      { en: "Quietly reduce the project scope to save costs.", vi: "Lặng lẽ cắt giảm phạm vi để tiết kiệm chi phí." },
      { en: "Cancel the project yourself.", vi: "Tự mình hủy dự án." }
    ],
    a: 1,
    exp: "Đáp án đúng: thành công của dự án đo cả bằng giá trị và lợi ích kinh doanh, không chỉ tiến độ và chi phí. Khi lợi ích không còn khả thi, PM báo nhà tài trợ và đề xuất đánh giá lại business case (tiếp tục, thay đổi hoặc dừng). Tiếp tục như cũ lãng phí nguồn lực. Tự cắt phạm vi hoặc tự hủy dự án là vượt thẩm quyền."
  }
];
