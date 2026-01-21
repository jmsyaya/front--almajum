// UI / UX 가이드에 따른 스타일 정의 
const theme = {};

theme.PALLETE = { // gray빼고 완
    primary: {
        main: "#F4D7D5",
        sub: "#E2E3E4",
    },
    secondary: "#2E3A60",
    white: "#fff",
    gray: {
        100: "#e6e6e6", // 컨텐츠 테두리
        200: "#AEA8B2",
        300: "#666666", // placeholder
    },
    black: {
        main: "#101010", 
        sub: "#333333",

    },
    error: "#FF4B4B",
    background: {
        main: "#F8F8F8",
        white: "#ffffff",
        gray: "#e9e8eaff"
    }
}

theme.FONT_SIZE = { // 
    main: "50px",
    h1: "27px",
    h2: "23px",
    h2Sup: "22px",
    h3: "18px",
    h4: "17px",
    h5: "15px",
    h6: "14px",
    h7: "13px",
    p: "16px", // 세부내용 ()
    
}

theme.FONT_WEIGHT = { // o
    thin: "100",
    extraLIght: "200",
    light: "300",
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
    extraBold: "800",
    black: "900",
}

theme.FONT_LINE = { // 행간 
    main: "63px",
    h1: "38px",
    h2: "31px",
    h2Sup: "32px",
    h3: "26px",
    h4: "23px",
    h5: "22px", 
    h6: "21px",
    h7: "20px",
    p: "24px",
}

export default theme;
