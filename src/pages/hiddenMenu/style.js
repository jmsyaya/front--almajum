import styled from "styled-components";

const S = {};

S.Overlay = styled.div`
  position: fixed;
  inset: 0;

  /* 어두운 반투명 + 블러 */
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px); /* Safari */

  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.3s ease;

  z-index: 1000;
`;


S.Menu = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9999;
  width: 280px;
  height: 100vh;

  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  transition: transform 0.35s ease;
  z-index: 1001;
  padding: 24px;

  ul {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  li {
    list-style: none;
  }

  a,
  .logout {
    font-family: "paperlogy";
    width: 100%;
    display: block;
    padding: 12px 14px;
    border-radius: 10px;

    font-size: 16px;
    font-weight: 500;
    color: #222;
    text-align: left;

    background: transparent;
    border: none;
    cursor: pointer;

    transition: background-color 0.25s ease, transform 0.2s ease,
      color 0.2s ease;
  }

  /* ✨ hover 효과 */
  a:hover,
  .logout:hover {
    background: rgba(46, 58, 96, 0.08);
    transform: translateX(-4px);
  }

  /* ✨ active (현재 페이지) */
  a.active {
    background: rgba(46, 58, 96, 0.1);
    font-weight: 600;
  }
`;


S.CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  margin-bottom: 20px;
`;

export default S;
