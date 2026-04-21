import styled from "styled-components";

export const Container = styled.div`
  max-width: 1300px;
  margin: auto;
  padding: 20px 0;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
`;

// ! Header
export const HeaderDisayn = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  h1 {
    color: blue;
    cursor: pointer;
  }
  a {
    text-decoration: none;
    color: blue;
    font-weight: 500;
    transition: 0.3s;
    &:hover {
    color: mediumblue;
    text-decoration: underline;
    text-decoration-color: mediumblue;
    cursor: pointer;
    text-decoration-thickness: 2px;
    transform: translateY(-3px);
    }
  }
`;


export const Flex = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
`;


export const FlexAround = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 40px;
  div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    h1 {
        color: blue;
    }
    h3 {
        color: dodgerblue;
    }
    li {
        color: royalblue;
    }
  }
`;


export const Select = styled.select`
  padding: 5px 14px;
  border-radius: 8px;
  border: 2px solid #2196f3;
  background-color: white;
  color: #2196f3;
  font-size: 14px;
  cursor: pointer;
  outline: none;

  &:hover {
    border-color: #1976d2;
  }

  &:focus {
    border-color: #0d47a1;
    box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
  }
`;


export const Main = styled.main `
    background-color: #F0F8FF;
`