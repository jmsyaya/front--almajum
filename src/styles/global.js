// 전역에 사용되는 스타일을 적용시키기위한 파일
// 폰트, 리셋
import { createGlobalStyle } from 'styled-components'
import {reset} from 'styled-reset'

const GlobalStyle = createGlobalStyle`
  /* css 스타일 리셋 */
  ${reset}
* {
  margin: 0;
  padding: 0;
  word-break: keep-all;
}

*,
*:after,
*:before {
  -webkit-box-sizing: border-box;
  -moz-box-sizing: border-box;
  box-sizing: border-box;
}

a {
  text-decoration: none;
  color: inherit;
  width: 100%;
  height: 100%;
  display: flex;
    justify-content: center;
    align-items: center;
}

ul,
ol {
  list-style: none;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

b,
strong {
  font-weight: inherit;
}

i,
em,
address {
  font-style: inherit;
}

img {
  max-width: 100%;
  display: block;
}
span{
  display: block;
}

  html, body {
  width: 100%;
  height: 100%;
  margin: 0;
}
body {
  display: flex;
  justify-content: center;
}

.innertop{
  padding-top: 60px;
}
.innerbottom{
  padding-bottom: 60px;
}

.container{
  max-width: 430px;
  width: 100%;
  margin: 0 auto;
}


*.m200 {
  margin-bottom: 20rem;
}
*.m100 {
  margin-bottom: 10rem;
}
*.m80 {
  margin-bottom: 8rem;
}
*.m70 {
  margin-bottom: 7rem;
}
*.m60 {
  margin-bottom: 6rem;
}
*.m50 {
  margin-bottom: 5rem;
}
*.m40 {
  margin-bottom: 4rem;
}
*.m30 {
  margin-bottom: 3rem;
}
*.m20 {
  margin-bottom: 2rem;
}
*.m10 {
  margin-bottom: 1rem;
}
*.m5 {
  margin-bottom: 0.5rem;
}

  /*
    100 Thin
    200 Extra Light
    300 Light
    400 Regular
    500 Medium
    600 Semi Bold
    700 Bold
    800 Extra Bold
    900 Black 
  */

  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-1Thin.ttf) format('truetype');
    font-weight: 100;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-2ExtraLight.ttf) format('truetype');
    font-weight: 200;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-3Light.ttf) format('truetype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-4Regular.ttf) format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-5Medium.ttf) format('truetype');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-6SemiBold.ttf) format('truetype');
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-7Bold.ttf) format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-8ExtraBold.ttf) format('truetype');
    font-weight: 800;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'paperlogy';
    src: url(${process.env.PUBLIC_URL}/assets/fonts/paperlogy/Paperlogy-9Black.ttf) format('truetype');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }

  body {
    font-family: 'paperlogy';
    /* font-weight: 900; */
    box-sizing: border-box;
    text-shadow: 0 0 2px rgba(0, 0, 0, 0.05);
    letter-spacing: -0.2px;
    text-decoration: none;
    color: #131313;
    line-height: 1.3;
  }

  input,
  button,
  select,
  textarea {
    font-family: inherit;
  }
  
  input::placeholder {
    font-family: inherit;
  }

  button {
    cursor: pointer;
    border: none;
  }

`;
export default GlobalStyle;