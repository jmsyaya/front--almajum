import styled from "styled-components";

const S = {};

S.Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.3s ease;
  z-index: 1000;
`;

S.Menu = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  width: 280px;
  height: 100vh;
  background: #fff;
  transform: translateX(${({ $open }) => ($open ? "0" : "100%")});
  transition: transform 0.35s ease;
  z-index: 1001;
  padding: 20px;
`;

S.CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  margin-bottom: 20px;
`;

export default S;
