import styled from "styled-components";
import Styled from "styled-components";
import Leftside from "./Leftside";
import Main from "./Main";
import Rightside from "./Rightside";

const Home = (props) => {
  return (
    <Container>
      <Section>
        <h5>
          <a>Does your teem need more from jira? </a>
        </h5>
        <p> Get a free trail of our Standard plan.</p>
      </Section>
      <Topic>
        <h1>Projects / Customer_app</h1>
        <h2>CA board</h2>
        <input type="text" />
      </Topic>

      <Layout>
        <Leftside />
        <Main />
        <Rightside />
      </Layout>
    </Container>
  );
};

const Container = styled.div`
  padding-top: 52px;
  max-width: 100%;
`;

const Section = styled.section```
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 0 5px;
  }
`;

const Layout = styled.div`
  display: flex;
  grid-template-areas: "leftside main rightside";
  grid-template-columns: minmax(0, 5fr) minmax(0, 12fr) minmax(300px, 7fr);
  column-gap: 25px;
  row-gap: 25px;
  /* grid-template-row: auto; */
  margin: 25px 0;
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    padding: 0 5px;
  }
`;
const Topic = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;

  & > h1 {
    font-weight: 100;
    font-size: 12px;
    margin-bottom: 10px;
  }
  & > input {
    margin-top: 20px;
    width: 80px;
    height: 25px;
  }
`;

export default Home;
