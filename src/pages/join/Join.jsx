import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import S from './style';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeftLong, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const Join = () => {
   const eye = <FontAwesomeIcon icon={faEye} size='sm' />
   const eyeSlash = <FontAwesomeIcon icon={faEyeSlash} size='sm'/>
   const navigate = useNavigate();
   // react-hook-form 실무에서 많이 사용되는 form태그 관리 함수
   const { register, handleSubmit, getValues, watch, setValue, formState: { errors, isSubmitted, isSubmitting, isValid } } = useForm({ 
      mode: "onChange",
      defaultValues: {
         allAgreed: false,
         term1: false,
         term2: false,
         term3: false,
         term4: false,
      }   
   })//onChange 변경될 때마다 상태를 체크해라
  const join = handleSubmit(async (data) => {
      const { memberEmail, memberPassword, memberName } = data;
      const member = {
         memberEmail: memberEmail,
         memberPassword: memberPassword,
         memberName: memberName,
      }

      // fetch("http://localhost:4000/members") // 기본값은 GET (비동기 했을 때처럼)
      const response = await fetch("", {
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },
         body: JSON.stringify(member),
      })

      if (!response.ok) throw new Error("Data Fetching Error")

      const datas = await response.json();
      console.log(datas)
      navigate("/")
   })

   const [showPassword, setShowPassword] = useState({
      memberPassword: false,
      memberPasswordConfirm: false
   });
   const togglePasswordVisibility = (fieldName) => {
      setShowPassword((prev) => ({
         ...prev,
         [fieldName]: !prev[fieldName]
      }));
   };

   const term1 = watch("term1");
   const term2 = watch("term2");
   const term3 = watch("term3");
   const term4 = watch("term4");

   const handleAllCheck = (e) => {
      const isChecked = e.target.checked;
      setValue("term1", isChecked, {shouldValidate: true});
      setValue("term2", isChecked, {shouldValidate: true});
      setValue("term3", isChecked, {shouldValidate: true});
      setValue("term4", isChecked, {shouldValidate: true});
      setValue("allAgreed", isChecked, {shouldValidate: true});
   }

   useEffect(() => {
      const allChecked = term1 && term2 && term3 && term4;
      setValue("allAgreed", allChecked);
   }, [term1, term2, term3, term4, setValue]);

   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@#$%^&*])[\da-zA-Z!@#$%^&*]{8,16}$/;

   return (
      <S.Wrapper>
         <div>
            <S.BackButton to={"/login"} >
               <FontAwesomeIcon icon={faArrowLeftLong} />
            </S.BackButton>
            <S.H1 weight={"bold"}>회원가입</S.H1>
            <form onSubmit={join}>
               <S.Label>
                  <S.PEmail>이메일 *</S.PEmail>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type="text"
                        placeholder='이메일 주소를 입력해주세요'
                        {...register("memberEmail", {
                           required: true,
                           pattern: {
                              value: emailRegex,
                           },
                        })}
                     />
                  </S.InputWrapper>
                  {errors && errors?.memberEmail?.type === "required" && (
                     <S.ErrorMessage>이메일을 입력해주세요</S.ErrorMessage>
                  )}
                  {errors && errors?.memberEmail?.type === "pattern" && (
                     <S.ErrorMessage>올바른 이메일 형식이 아닙니다.</S.ErrorMessage>
                  )}

                  <S.PPassword>비밀번호 *</S.PPassword>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type={showPassword.memberPassword ? "text" : "password"}
                        placeholder='영문, 숫자, 특수문자 조합 8~16자'
                        {...register("memberPassword", {
                           required: true,
                           pattern: {
                              value: passwordRegex,
                           },
                        })}
                     />
                     <S.VisibilityButton
                        type="button"
                        onClick={() => togglePasswordVisibility("memberPassword")}
                     >
                        {showPassword.memberPassword ? eye: eyeSlash} {/* 아이콘을 상황에 맞게 변경 */}
                     </S.VisibilityButton>
                  </S.InputWrapper>
                  {errors && errors?.memberPassword?.type === 'required' && (
                     <S.ErrorMessage>비밀번호를 입력해주세요</S.ErrorMessage>
                  )}
                  {errors && errors?.memberPassword?.type === 'pattern' && (
                     <S.ErrorMessage>영문, 숫자, 특수문자 조합 8~16자로 입력해주세요</S.ErrorMessage>
                  )}
                  { }
               </S.Label>
               <S.Label>
                  <S.PPassword>비밀번호 확인 *</S.PPassword>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type={showPassword.memberPasswordConfirm ? "text" : "password"}
                        placeholder='비밀번호를 한 번 더 입력해주세요'
                        {...register("memberPasswordConfirm", {
                           required: true,
                           validate: {
                              matchPassword: (memberPasswordConfirm) => {
                                 const { memberPassword } = getValues()
                                 return memberPassword === memberPasswordConfirm
                              }
                           }
                        })}
                     />
                     <S.VisibilityButton
                        type="button"
                        onClick={() => togglePasswordVisibility("memberPasswordConfirm")}
                     >
                        {showPassword.memberPasswordConfirm ? eye: eyeSlash} {/* 아이콘을 상황에 맞게 변경 */}
                     </S.VisibilityButton>
                  </S.InputWrapper>
                  {errors && errors?.memberPasswordConfirm && (
                     <S.ErrorMessage>비밀번호가 일치하지 않습니다.</S.ErrorMessage>
                  )}
               </S.Label>
               <S.Label>
                  <S.PPassword>이름 *</S.PPassword>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type={"text"}
                        placeholder='이름을 입력해주세요'
                        {...register("memberName", {
                           required: true,
                        })}
                     />
                  </S.InputWrapper>
                  {errors && errors?.memberName?.type === 'required' && (
                     <S.ErrorMessage>이름을 입력해주세요.</S.ErrorMessage>
                  )}
               </S.Label>
               <S.Button
                  disabled={!isValid}
                  $isValid={isValid}
                  type="submit"
               >
                  {isSubmitting ? "인증 중..." : "인증하기"}
               </S.Button>

               <S.Div>
                  <S.H4><S.Checkbox type={"checkbox"} {...register("allAgreed")}  onChange={handleAllCheck}/>아래 약관에 모두 동의합니다</S.H4>
                  <S.TermsWrapper>
                     <S.H5><S.Checkbox type={"checkbox"} {...register("term1", {required: true} )} />이용약관 필수 동의</S.H5>
                     <S.Link>자세히 보기</S.Link>
                  </S.TermsWrapper>
                  <S.TermsWrapper>
                     <S.H5><S.Checkbox type={"checkbox"} {...register("term2", {required: true} )}/>개인정보 처리방침 필수 동의</S.H5>
                     <S.Link>자세히 보기</S.Link>
                  </S.TermsWrapper>
                  <S.TermsWrapper>
                     <S.H5><S.Checkbox type={"checkbox"} {...register("term3", {required: true} )}/>위치정보 이용약관 필수 동의</S.H5>
                     <S.Link>자세히 보기</S.Link>
                  </S.TermsWrapper>
                  <S.TermsWrapper>
                     <S.H5><S.Checkbox type={"checkbox"} {...register("term4", {required: true} )}/>만 14세 이상임에 필수 동의</S.H5>
                  </S.TermsWrapper>
               </S.Div>
            </form>
         </div>
      </S.Wrapper>
   );
};

export default Join;