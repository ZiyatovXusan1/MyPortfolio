import React from "react";
import { Container, Flex, FlexAround, HeaderDisayn, Main, Select } from "./Header.styled";
import myImg from '../../assets/Me.jpg'
import { Link } from "react-router-dom";
function Header() {
  
  return (
    <div>
      <Container>
        <HeaderDisayn>
          <h1>Xusan's Portfolio</h1>
          <Flex>
            <Link to='./'><a href="">Home</a></Link>
           <Link to='./AboutMe'><a href="">About Me</a></Link>
            <a href="">Contact Me</a>
            <a href="">Projects</a>
          </Flex>
          <Select>
            <option value="uz">O‘zbek</option>
            <option value="ru">Русский</option>
            <option value="eng">English</option>
          </Select>
        </HeaderDisayn>
      </Container>
      <Main>
        <Container>
          <FlexAround>
            <div>
              <h1>Hey There I'm Xusan</h1>
              <h3>Web Developer + UI Designer</h3>
              <ul>
                <li>
                  Front-End Developer crafting modern and responsive web
                  experiences
                </li>
                <li>Building clean, fast and user-friendly websites</li>
                <li>Turning ideas into interactive digital products</li>
                <li>Focused on performance, design and usability</li>
              </ul>
            </div>
            <div>
                <img className="myImg" src={myImg} alt="" />
            </div>
          </FlexAround>
        </Container>
      </Main>
    </div>
  );
}

export default Header;
