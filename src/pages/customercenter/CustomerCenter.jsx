import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import S from "./style";

/**
 * CustomerCenter (일대일 문의-silver1229)
 * - React state로 UI/검증
 * - src/styles/common.js + theme.js
 */
const CustomerCenter = () => {
  const navigate = useNavigate();

  // 문의 등록 / 문의 내역 탭
  const [tab, setTab] = useState("create"); // 'create' | 'list'

  // 등록 폼 상태
  const [form, setForm] = useState({
    category: "", // 문의 유형
    title: "",
    emailLocal: "",
    emailDomain: "",
    phone: "",
    content: "",
    file: null,
  });

  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => {
    const next = {};
    if (!form.category) next.category = "* 표시된 항목은 필수 입력 항목입니다.";
    if (!form.title.trim()) next.title = "문의 제목을 입력해주세요.";
    if (!form.emailLocal.trim() || !form.emailDomain.trim()) {
      next.email = "이메일을 입력해주세요.";
    } else {
      // 최소한의 형식 체크
      const email = `${form.emailLocal}@${form.emailDomain}`;
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!ok) next.email = "이메일 형식이 올바르지 않습니다.";
    }
    if (!form.phone.trim()) next.phone = "전화번호를 입력해 주세요.";
    if (!form.content.trim()) next.content = "내용을 입력해주세요.";
    return next;
  }, [form]);

  const hasError = Object.keys(errors).length > 0;

  const onChange = (key) => (e) => {
    const value = e?.target?.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onPickFile = (e) => {
    const file = e.target.files && e.target.files[0];
    setForm((prev) => ({ ...prev, file }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (hasError) return;

    // 지금은 UI만 구현
    alert("문의가 등록되었습니다. (임시)\n추후 API 연결 필요");

    setForm({
      category: "",
      title: "",
      emailLocal: "",
      emailDomain: "",
      phone: "",
      content: "",
      file: null,
    });
    setTouched(false);
    setTab("list");
  };

  const goFAQ = () => navigate("/customer-center/faq");

  return (
    <S.Page className="container innertop innerbottom">
      <S.TopRow>
        <S.TabGroup>
          <S.TabButton
            type="button"
            $active={tab === "create"}
            onClick={() => setTab("create")}
          >
            문의 등록
          </S.TabButton>
          <S.TabButton
            type="button"
            $active={tab === "list"}
            onClick={() => setTab("list")}
          >
            문의 내역
          </S.TabButton>
        </S.TabGroup>

        <S.FaqButton type="button" onClick={goFAQ}>
          자주 묻는 질문
        </S.FaqButton>
      </S.TopRow>

      {tab === "create" ? (
        <S.Form onSubmit={onSubmit}>
          <S.Field>
            <S.Label>
              * 문의 유형
            </S.Label>
            <S.Select
              value={form.category}
              onChange={onChange("category")}
              $hasError={touched && !!errors.category}
            >
              <option value="" disabled>
                문의 유형을 선택해주세요.
              </option>
              <option value="product">제품/상품 관련</option>
              <option value="order">주문/결제 관련</option>
              <option value="account">회원/계정 관련</option>
              <option value="etc">기타</option>
            </S.Select>
            {touched && errors.category && <S.Error>{errors.category}</S.Error>}
          </S.Field>

          <S.Field>
            <S.Label>
              * 문의 제목
            </S.Label>
            <S.Input
              value={form.title}
              onChange={onChange("title")}
              placeholder="문의 제목"
              $hasError={touched && !!errors.title}
            />
            {touched && errors.title && <S.Error>{errors.title}</S.Error>}
          </S.Field>

          <S.Field>
            <S.Label>
              * 문의자 정보
            </S.Label>
            <S.Row>
              <S.EmailLeft
                value={form.emailLocal}
                onChange={onChange("emailLocal")}
                placeholder="이메일"
                $hasError={touched && !!errors.email}
              />
              <S.At>@</S.At>
              <S.EmailRight
                value={form.emailDomain}
                onChange={onChange("emailDomain")}
                placeholder="이메일"
                $hasError={touched && !!errors.email}
              />
            </S.Row>
            {touched && errors.email && <S.Error>{errors.email}</S.Error>}

            <S.Input
              style={{ marginTop: 10 }}
              value={form.phone}
              onChange={onChange("phone")}
              placeholder="전화번호를 입력해 주세요"
              $hasError={touched && !!errors.phone}
            />
            {touched && errors.phone && <S.Error>{errors.phone}</S.Error>}
          </S.Field>

          <S.Field>
            <S.Label>
              * 내용
            </S.Label>
            <S.Textarea
              value={form.content}
              onChange={onChange("content")}
              placeholder="내용"
              $hasError={touched && !!errors.content}
            />
            {touched && errors.content && <S.Error>{errors.content}</S.Error>}
          </S.Field>

          <S.Field>
            <S.FileRow>
              <S.FileButton type="button" onClick={() => document.getElementById("cc-file").click()}>
                파일 첨부
              </S.FileButton>
              <S.FileName>
                {form.file ? form.file.name : "파일 첨부는 jpg, png 등 이미지 파일만 가능합니다."}
              </S.FileName>
            </S.FileRow>
            <input
              id="cc-file"
              type="file"
              accept="image/*"
              onChange={onPickFile}
              style={{ display: "none" }}
            />
            <S.Helper>
              파일 첨부는 jpg, png 등 이미지 파일만 가능합니다.
            </S.Helper>
          </S.Field>

          <S.ActionRow>
            <S.PrimaryButton type="submit">등록하기</S.PrimaryButton>
            <S.SecondaryButton
              type="button"
              onClick={() => {
                setForm({
                  category: "",
                  title: "",
                  emailLocal: "",
                  emailDomain: "",
                  phone: "",
                  content: "",
                  file: null,
                });
                setTouched(false);
              }}
            >
              뒤로가기(취소)
            </S.SecondaryButton>
          </S.ActionRow>
        </S.Form>
      ) : (
        <S.ListWrap>
          <S.FilterRow>
            <S.Chips>
              <S.ChipButton type="button" $active>
                2주
              </S.ChipButton>
              <S.ChipButton type="button">1개월</S.ChipButton>
              <S.ChipButton type="button">3개월</S.ChipButton>
              <S.ChipButton type="button">기간선택</S.ChipButton>
            </S.Chips>
            <S.SearchButton type="button">검색</S.SearchButton>
          </S.FilterRow>

          <S.Table>
            <S.TableHead>
              <span>문의 날짜</span>
              <span>문의 유형</span>
              <span>제목</span>
              <span>답변 여부</span>
            </S.TableHead>
            <S.Empty>
              문의 내역이 없습니다.
            </S.Empty>
          </S.Table>
        </S.ListWrap>
      )}
    </S.Page>
  );
};

export default CustomerCenter;