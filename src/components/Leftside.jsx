import styled from "styled-components";

const Leftside = (props) => {
  return (
    <Container>
      <ArtCard>
        <Widget>
          <div>
            <span> TO DO 1 ISSUE</span>
            <span>+Create Issue</span>
          </div>
        </Widget>
      </ArtCard>
    </Container>
  );
};

const Container = styled.div`
  width: 300px;
  height: 300px;
`;
const ArtCard = styled.div`
  text-align: center;
  overflow: hidden;
  background-color: white;
  margin-top: 80px;
  height: 100px;
  border-radius: 5px;
  transition: box-shadow 83ms;
  position: relative;
  border: none;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 15%), 0 0 0 rgb(0 0 0 / 20%);
`;

const Widget = styled.div`
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  padding-top: 12px;
  padding-bottom: 12px;

  div {
    display: flex;
    flex-direction: column;
    text-align: left;
  }
  span {
    margin-left: 15px;
    font-size: 12px;
    line-height: 1.33;
    &:first-child {
      color: rgba(0, 0, 0, 0.6);
    }
    &:nth-child(2) {
      color: rgba(0, 0, 0, 1);
    }
  }
  svg {
    color: rgba(0, 0, 0, 1);
  }
`;

const Item = styled.a`
  border-color: rgba(0, 0, 0, 0.8);
  text-align: left;
  padding: 12px;
  display: block;

  span {
    display: flex;
    align-items: center;
    color: rgba(0, 0, 0, 1);
    svg {
      color: rgba(0, 0, 0, 1);
    }
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.08);
  }
`;
const CommunityCard = styled(ArtCard)`
  padding: 8px 0 0;
  text-align: left;

  display: flex;
  flex-direction: column;
  
    
    span {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }
`;
export default Leftside;
