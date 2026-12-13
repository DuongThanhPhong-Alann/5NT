# Bản Thiết Kế Đa Góc Độ & Chi Tiết Kỹ Thuật (Character & Weapon Turnaround Specs)

Tài liệu này mô tả chi tiết **4 góc độ chuẩn sản xuất 3D** (**Chính diện / Góc nghiêng 90° / Mặt sau / Cận cảnh chi tiết & mặt cắt**) bám sát 100% tạo hình đã duyệt trong thư mục `concept_art/`, giúp thống nhất tuyệt đối khi vẽ **Turnaround Sheet** (ảnh nhiều góc độ) và khi dựng model 3D trong Blender / Unreal / Unity.

---

## Phần I — Thông Số Đa Góc Độ 5 Nhân Vật Chính (Character Turnaround Blueprints)

### 1. Hệ Kim — Nam Kiếm Sĩ Vương Quốc Đá (`01_he_kim_nam_kiem_si.jpg`)
- **Tỷ lệ chuẩn:** Chiều cao `180 cm` (tỷ lệ 7.5 đầu chuẩn anime Genshin nam trưởng thành).
- **Góc Chính diện (Front — A-Pose):**
  - Tóc bạch kim tỉa lớp sắc nét, kẹp tóc cành vàng bên thái dương phải; mắt vàng hổ phách.
  - Áo cổ đứng đen hắc diện thạch phối lót trắng ngà thêu viền vàng đối xứng; khóa **Đá Hệ Kim màu vàng** gắn ngực trái có tua rua lụa vàng.
  - Giáp vai đá xám chạm khắc hình học viền vàng 2 bên cân xứng; găng tay giáp da đen nạm tinh thể vàng ở mu bàn tay và cổ tay.
  - Đai lưng da hai tầng có khóa hình thoi đá-vàng; bốt giáp cao đến dưới gối bọc mũi kim loại.
- **Góc Nghiêng 90° (Side Profile — Trái & Phải):**
  - Đường sống mũi thẳng, góc hàm sắc gọn; phần đuôi tóc thấp buộc lệch sau gáy nhô ra nhẹ, kẹp cành vàng lộ rõ ở góc nghiêng phải.
  - Giáp vai xếp **3 tầng phiến đá (lamellar plates)** có độ dày `1.5 cm`, hở khe tinh tế để cánh tay nâng cao không cấn giáp.
  - Độ dày ống giáp cổ tay và giáp ống chân ôm sát form bắp chân, mặt bên ngoài có sống đá nổi hình mũi tên hướng xuống.
- **Góc Mặt Sau (Back View):**
  - Tóc sau gáy buộc đuôi thấp bằng vòng kim loại vàng kèm 2 dải dây tua ngắn.
  - Áo choàng đen bất đối xứng gắn vào khóa vai trái, rủ chéo sang phải để lộ một nửa lưng áo vest đen thêu biểu tượng **Đỉnh Đá Mẹ** bằng chỉ vàng.
  - **Cơ chế mang vũ khí sau lưng:** Hai chốt đá-vàng hình thoi dọc cột sống tạo lực từ trường giữ **Kiếm Đá Hệ Kim** lơ lửng chéo từ vai phải xuống hông trái (không cần bao da).
  - Vạt áo đuôi tôm xẻ chữ V ở sau lưng, viền họa tiết hình học đá cổ màu vàng kim.
- **Cận Cảnh Chi Tiết (Close-up Callouts):**
  - **Ổ khảm Đá Kim:** Viên đá vàng cắt giác hình thoi sắc cạnh, giữ bởi 4 ngàm vàng uốn hình cánh chim nhỏ.
  - **Chất liệu PBR:** Đá chạm khắc (`Roughness 0.55`, cạnh vát sáng), viền vàng kim (`Metallic 0.92`, `Roughness 0.22`), vải áo đen (`Roughness 0.85`).

---

### 2. Hệ Mộc — Nữ Pháp Sư Vương Quốc Thiên Nhiên (`02_he_moc_nu_phap_su.jpg`)
- **Tỷ lệ chuẩn:** Chiều cao `165 cm` (tỷ lệ 7 đầu thanh thoát).
- **Góc Chính diện (Front — A-Pose):**
  - Tóc nâu hạt dẻ ánh vàng uốn lọn mềm, hai bím mảnh hai bên mặt cài hoa trắng nhỏ và lá xanh; mắt xanh lục bảo sáng trong.
  - Váy corset xanh lục bảo viền chỉ vàng tạo đường cong hình chiếc lá ôm eo; trâm **Đá Hệ Mộc xanh lá** cắt giác oval gắn ở cổ áo cao.
  - Hai tầng tà váy dáng cánh lá xanh xếp lên váy lót xếp ly trắng kem; bốt cao qua gối màu xanh rêu quấn dây leo sống và gắn đá ngọc nhỏ ở mũi giày.
- **Góc Nghiêng 90° (Side Profile — Trái & Phải):**
  - Độ rủ mềm của dải choàng voan xanh ngọc bán trong suốt nối từ vòng vai lá, đọng hạt phấn hoa phát sáng nhẹ.
  - Phom váy loe nhẹ tự nhiên dạng cánh hoa nở; găng tay hở ngón dạng vòng tay gỗ-vàng ôm cẳng tay.
  - Gót bốt cao `5 cm` bọc kim loại vàng chạm hình gân lá.
- **Góc Mặt Sau (Back View):**
  - Mái tóc dài xõa hình chữ V quá eo, ngang đỉnh đầu sau có vòng dây leo mảnh đính 3 bông hoa trắng nhỏ.
  - Hai cánh voan bán trong suốt mở ra như cánh bướm từ khóa lá vàng giữa hai bả vai.
  - Lưng váy corset đan dây lụa vàng chéo tinh xảo; tà váy sau kéo dài thành 2 cánh lá lớn dài đến bắp chân (dài hơn mặt trước).
  - **Cơ chế mang vũ khí sau lưng:** Trượng Phép bay lơ lửng nghiêng sau lưng bên phải với vòng lá sáng mờ xoay chậm quanh trục cán.
- **Cận Cảnh Chi Tiết (Close-up Callouts):**
  - **Trâm Đá Mộc:** Viên ngọc lục bảo trong suốt chứa gân lá phát sáng bên trong, ôm bởi khung dây leo vàng.
  - **Chất liệu PBR:** Voan bán trong suốt (`Opacity 0.45`, phát sáng viền fresnel xanh lục), lụa xanh ngọc (`Roughness 0.45`, sheen nhẹ), lá sống (`Subsurface Scattering 0.6`).

---

### 3. Hệ Thủy — Nữ Chiến Binh Vương Quốc Đại Dương (`03_he_thuy_nu_chien_binh.jpg`)
- **Tỷ lệ chuẩn:** Chiều cao `168 cm` (tỷ lệ 7.2 đầu linh hoạt, chuẩn chiến binh cơ động).
- **Góc Chính diện (Front — A-Pose):**
  - Tóc xanh ngọc bích uốn sóng, trang sức nhánh san hô hồng hai bên, vây tai thủy tộc ánh ngọc và chuỗi ngọc trai rủ bên tóc phải; dây trán bạc đính hạt ngọc giữa trán.
  - Giáp ngực trắng-bạc chạm sóng biển đính nhánh san hô nhỏ; thân áo liền quần xanh sapphire họa tiết vảy cá ánh xà cừ; khóa **Đá Hệ Thủy xanh dương** hình giọt nước tại thắt lưng vàng kèm 2 dây ngọc trai rủ quanh hông.
  - Váy voan xanh ngọc bán trong suốt tạo hiệu ứng vây cá; giáp ống chân cao qua gối màu xanh biển viền vàng ánh bạc.
- **Góc Nghiêng 90° (Side Profile — Trái & Phải):**
  - Hình dáng vây tai uốn cong xuôi về sau tăng tính khí động học dưới nước; giáp vai nhỏ dạng vỏ sò ôm bắp tay trên.
  - Độ dày dây chuỗi ngọc trai rủ từ eo ra hông, giáp đùi ốp vỏ trai ánh xanh ngọc.
  - Đế giày mảnh ôm bàn chân có vây gót nhỏ màu vàng-bạc giúp chuyển hướng nhanh dưới nước.
- **Góc Mặt Sau (Back View):**
  - Tóc dài gợn sóng chia 3 lọn lớn rủ xuống giữa lưng, lộ phần cổ áo chữ Y đính khóa ngọc trai sau gáy.
  - Hai dải lụa vây cá trong suốt gắn sau vai bay dài mềm mại; dọc sống lưng đính dãy vảy bạc mảnh chạy xuống thắt lưng.
  - Thắt lưng sau thắt nút hình sóng cuộn có 2 dải chuỗi ngọc trai ngắn; vạt váy sau dáng đuôi cá nhiều tầng xẻ giữa.
  - **Cơ chế mang vũ khí sau lưng:** Đinh Ba gắn chéo sau lưng qua vòng khóa nước phát sáng, 3 mũi pha lê hướng lên trên vai trái.
- **Cận Cảnh Chi Tiết (Close-up Callouts):**
  - **Ổ khảm Đá Thủy:** Giọt pha lê sapphire có vòng xoáy nước vi mô phát sáng bên trong, nẹp viền vàng hình ngọn sóng ôm quanh.
  - **Chất liệu PBR:** Vảy áo ánh xà cừ (`Iridescence 0.8`, `Roughness 0.25`), ngọc trai (`Roughness 0.15`, clearcoat), pha lê nước (`Transmission 0.85`, `IOR 1.33`).

---

### 4. Hệ Hỏa — Nam Cung Thủ Vương Quốc Núi Lửa (`04_he_hoa_nam_cung_thu.jpg`)
- **Tỷ lệ chuẩn:** Chiều cao `176 cm` (tỷ lệ 7.4 đầu gọn gàng, săn chắc).
- **Góc Chính diện (Front — A-Pose):**
  - Tóc đỏ sẫm cắt nhọn sắc sảo, ngọn tóc chuyển màu cam lửa; mắt đỏ cam ánh vàng.
  - Thiết kế bất đối xứng đặc trưng cung thủ: vai trái bọc giáp đá núi lửa hắc diện thạch nứt mạch dung nham sáng rực; vai phải để gọn linh hoạt khi kéo dây cung.
  - Áo chiến đỏ thẫm-đen chéo ngực có huy hiệu **Đá Hệ Hỏa màu đỏ** hình mặt trời/ngọn lửa phát sáng; cẳng tay trái đeo ống giáp chống va dây cung, tay phải đeo găng bắn cung hở 2 ngón.
  - Tà áo khoác đỏ thêu họa tiết lửa vàng, viền rách cháy xém nhẹ; quần chiến đen bó gọn và giáp ống chân hắc diện thạch.
- **Góc Nghiêng 90° (Side Profile — Trái & Phải):**
  - Góc nghiêng trái làm nổi bật các gai đá núi lửa nhô nhẹ trên cầu vai và ống giáp cẳng tay bảo vệ cổ tay cầm cung.
  - Góc nghiêng phải lộ rõ dải đai da chéo ngực nối vòng sang ống tên sau lưng, vạt áo khoác vát chéo cao ở hông để không vướng khi chạy nhảy.
- **Góc Mặt Sau (Back View):**
  - Hai dải khăn đỏ dài rách tàn lửa buông từ khóa cổ áo sau gáy.
  - **Ống tên núi lửa (Volcanic Quiver)** làm bằng da đen bọc khung hắc diện thạch đeo chéo sau vai phải, chứa 7 mũi tên thân đen đầu tinh thể đỏ rực.
  - Khóa đai lưng phía sau khắc biểu tượng **5 ngọn núi lửa vây quanh 1 ngọn trung tâm** bằng vàng nóng chảy.
  - Vạt áo choàng sau xẻ đôi dạng cánh phượng hoàng giúp di chuyển tốc độ cao.
- **Cận Cảnh Chi Tiết (Close-up Callouts):**
  - **Huy hiệu Đá Hỏa:** Viên hồng ngọc núi lửa nứt mạch dung nham với ngọn lửa lõi ở tâm, bọc khung vàng hình 8 tia nắng.
  - **Chất liệu PBR:** Hắc diện thạch (`Roughness 0.35`, khe nứt `Emission` cam-đỏ), da chiến (`Roughness 0.65`), viền áo tàn lửa (`Alpha Clip` + ánh đỏ cam nóng).

---

### 5. Hệ Thổ — Nam Đấu Sĩ Sa Mạc Ốc Đảo (`05_he_tho_nam_dau_si.jpg`)
- **Tỷ lệ chuẩn:** Chiều cao `186 cm` (tỷ lệ 7.6 đầu vai rộng, cơ bắp khỏe khoắn).
- **Góc Chính diện (Front — A-Pose):**
  - Da rám nắng, tóc nâu sẫm buộc búi cao sau đầu, băng đô vải cát sa mạc; mắt nâu hổ phách ấm áp, vững chãi.
  - Khăn choàng cổ vải cát thô quấn nhiều vòng; giáp vai phải bằng đồng cổ khắc hoa văn xoắn ốc 3 tầng, tay trái trần đeo vòng bắp tay đồng và băng da quấn cẳng tay.
  - Áo gi-lê da nâu có dây đai chéo ngực; thắt lưng đồng lớn khảm **Đá Hệ Thổ màu nâu** ở tâm, phối dải khăn ốc đảo màu xanh ngọc lam dệt hoa văn hình học và tua rua vàng.
  - Quần thụng chiến binh nâu sẫm nhét vào bốt giáp đá-đồng dày dặn.
- **Góc Nghiêng 90° (Side Profile — Trái & Phải):**
  - Độ dày khối giáp vai đồng bên phải (`2.2 cm`) bo tròn chịu va đập; băng da quấn cẳng tay chồng lớp rõ nếp vải.
  - Đai hông treo túi da đựng đá mài và bình nước ốc đảo bên hông trái; đế bốt dày có rãnh gai bám cát và sỏi đá.
- **Góc Mặt Sau (Back View):**
  - Búi tóc cao buộc bằng dây da nâu, 2 đuôi băng đô rủ dài xuống ngang bả vai.
  - Lưng áo gi-lê da nâu có tấm ốp đồng hình lục giác ở giữa 2 bả vai tích hợp **ngàm móc treo Búa Chiến** chịu lực lớn.
  - Tấm khăn thắt lưng ốc đảo màu xanh ngọc lam rủ sau hông cân đối với vạt trước; hai bên hông sau treo túi hành trang du mục có khóa đồng.
- **Cận Cảnh Chi Tiết (Close-up Callouts):**
  - **Khóa Đá Thổ:** Viên đá lục giác màu nâu hổ phách khắc cổ văn địa chấn phát sáng vàng nâu, cố định bằng 4 đinh tán đồng cổ.
  - **Chất liệu PBR:** Đồng cổ (`Metallic 0.85`, `Roughness 0.38`, lớp patina nhẹ ở khe chạm), vải cát sa mạc (`Roughness 0.92`, vân dệt rõ), da nâu dày (`Roughness 0.6`).

---

## Phần II — Thông Số Đa Góc Độ 5 Vũ Khí Trấn Phái (Weapon Orthographic Blueprints)

Mỗi vũ khí được quy chuẩn theo **4 hình chiếu kỹ thuật** (Mặt Chính diện / Mặt Cạnh bên / Mặt Cắt Ngang & Đầu trên / Cận cảnh Ổ Khảm Đá Nguyên Tố):

| Vũ khí trấn phái | Chiều dài tổng | Mặt Chính diện (Front) | Mặt Cạnh bên (Side Thickness) | Mặt cắt ngang (Cross-Section) | Cơ chế ổ khảm Đá Nguyên Tố |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Kim Thạch Vương Thần Kiếm** *(Hệ Kim)* | `135 cm` (lưỡi `102 cm`, cán `33 cm`) | Lưỡi thẳng bản rộng vát nhọn 2 cạnh, chắn tay dáng cánh vàng đối xứng, 2 rãnh đá đen chạy dọc thân lưỡi. | Độ dày sống kiếm `1.8 cm` ở gốc thuôn về `0.3 cm` ở mũi; chắn tay dày `3.2 cm` bọc 2 mặt cân đối. | Hình thoi 6 cạnh sắc bén, lõi trung tâm có rãnh năng lượng ánh vàng xuyên suốt hai mặt. | Ổ khảm giữa chắn tay dạng 4 chấu kim loại vàng ôm trọn viên **Đá Kim Vàng** lộ 2 mặt trước–sau. |
| **Thế Giới Thụ Thánh Trượng** *(Hệ Mộc)* | `190 cm` (đỉnh `42 cm`, thân `148 cm`) | Thân gỗ xoắn kép kết dây leo vàng, đỉnh trượng dạng vương miện cành lá vàng tạo vòng tròn mở ôm lõi ngọc xanh. | Thân gỗ uốn lượn chữ S nhẹ (biên độ `3.5 cm`), đỉnh trượng dạng lồng **3 chiều (360°)** gồm 3 nhánh cành đối xứng góc `120°`. | Thân tròn đường kính `3.2 cm` có rãnh dây leo nổi; nhìn từ trên xuống đỉnh trượng là tam giác lá vàng bao quanh tinh thể trung tâm. | **Đá Mộc Xanh Lá** lơ lửng không chạm ở chính tâm lồng cành vàng, xoay chậm `15°/giây`. |
| **Hải Vương Leviathan Đinh Ba** *(Hệ Thủy)* | `215 cm` (đầu `58 cm`, cán `157 cm`) | 3 mũi pha lê xanh (mũi giữa dài hơn 2 mũi bên `14 cm`), cổ đinh ba tạo hình vây cá vàng-xanh, đuôi cán gắn tinh thể nhọn. | Mũi giữa hình chóp 4 cạnh dày `2.8 cm`; 2 mũi bên vát cong nhẹ về trước dạng móc sóng, dải nước xoắn vòng 3D quanh cán. | Cán bát giác đường kính `3.0 cm` khảm rãnh xanh phát sáng chống trượt dưới nước; 3 mũi xếp thẳng hàng trên một mặt phẳng. | **Đá Thủy Xanh Dương** gắn tại tâm cổ đinh ba 2 mặt, nối trực tiếp mạch dẫn nước lên cả 3 mũi pha lê. |
| **Ngũ Hỏa Sơn Thái Dương Cung** *(Hệ Hỏa)* | `155 cm` (sải cánh cong `142 cm`, độ sâu `48 cm`) | Hai cánh cung hắc diện thạch bọc cánh phượng vàng đối xứng, dây cung tia lửa mặt trời căng thẳng, vòng hào quang lửa phía trên tay cầm. | Độ dày cánh cung `4.5 cm` ở gốc vát mỏng `1.2 cm` về đầu móc dây; thân cánh có khe rãnh kép tỏa nhiệt phát sáng bên trong. | Cánh cung mặt cắt hình chữ D vát cạnh đá núi lửa; tay cầm bọc da đen hình bầu dục (`3.5 x 2.8 cm`) vừa lòng bàn tay. | **Đá Hỏa Đỏ** gắn trên mặt trước khớp tay cầm (riser), truyền trực tiếp tia lửa tạo dây cung năng lượng và đầu mũi tên. |
| **Đất Mẹ Thái Cổ Thần Chùy** *(Hệ Thổ)* | `165 cm` (đầu búa `52 x 32 x 32 cm`, cán `133 cm`) | Đầu búa khối đá chạm cổ văn đối xứng 2 đầu, viền đồng vàng dày, giữa thân búa khắc vòng tròn phù văn phát sáng; đuôi cán có vòng móc sắt. | Hai mặt đập hình bát giác phẳng diện tích `28 x 28 cm` khắc ấn địa chấn; cạnh trên và dưới có sống đá nhô chịu lực nén. | Đầu búa hình khối 8 cạnh đặc nguyên khối; cán vuông bo tròn 4 góc (`4.2 cm`) bọc da đan chéo có thanh đồng gia cố 4 mặt. | **Đá Thổ Nâu** gắn 2 mặt trước–sau ngay tâm đầu búa trong khung mặt trời đồng cổ, tỏa vòng phù văn địa chấn lơ lửng xung quanh. |

---

## Phần III — Danh Sách 10 Bộ Tranh Đa Góc Độ Đã Hoàn Thiện

Toàn bộ **10 bộ bản vẽ đa góc độ chuẩn sản xuất 3D** đã được tạo đồng bộ 100% với 12 tranh gốc và lưu trong thư mục `concept_art/` (đồng thời tích hợp sẵn vào Bách Khoa Toàn Thư `C` trong game):

### A. 5 Bản Vẽ Đa Góc Độ Nhân Vật (`concept_art/turnarounds/`)
1. `01_kim_turnaround.jpg` — Model Sheet 4 góc (Trước / Nghiêng 90° / Sau / 3/4 cầm kiếm + Cận cảnh mặt & Đá Kim) cho **Nam Kiếm Sĩ Hệ Kim**
2. `02_moc_turnaround.jpg` — Model Sheet 4 góc cho **Nữ Pháp Sư Hệ Mộc**
3. `03_thuy_turnaround.jpg` — Model Sheet 4 góc cho **Nữ Chiến Binh Hệ Thủy**
4. `04_hoa_turnaround.jpg` — Model Sheet 4 góc cho **Nam Cung Thủ Hệ Hỏa**
5. `05_tho_turnaround.jpg` — Model Sheet 4 góc cho **Nam Đấu Sĩ Hệ Thổ**

### B. 5 Bản Vẽ Kỹ Thuật Đa Góc Độ Vũ Khí Trấn Phái (`concept_art/weapons_multiangle/`)
6. `01_kiem_kim_multiangle.jpg` — Bản vẽ 4 góc + mặt cắt + cận cảnh ổ Đá Kim Vàng cho **Kim Thạch Vương Thần Kiếm**
7. `02_truong_moc_multiangle.jpg` — Bản vẽ 4 góc + hình chiếu đỉnh 360° + cận cảnh Đá Mộc Xanh Lá cho **Thế Giới Thụ Thánh Trượng**
8. `03_dinh_ba_thuy_multiangle.jpg` — Bản vẽ 4 góc + mặt cắt cán bát giác + cận cảnh Đá Thủy Xanh Dương cho **Hải Vương Leviathan Thần Đinh Ba**
9. `04_cung_hoa_multiangle.jpg` — Bản vẽ 4 góc + mũi tên lửa + mặt cắt cánh cung + cận cảnh Đá Hỏa Đỏ cho **Ngũ Hỏa Sơn Thái Dương Thần Cung**
10. `05_bua_tho_multiangle.jpg` — Bản vẽ 4 góc + mặt đập bát giác + cận cảnh Đá Thổ Nâu cho **Đất Mẹ Thái Cổ Thần Chùy**

*(Lưu ý: Dàn 6 Phản Diện Phe Hắc Ám chính thức đã sử dụng bộ 6 artwork do tác giả cung cấp tại `concept_art/villains/`.)*
