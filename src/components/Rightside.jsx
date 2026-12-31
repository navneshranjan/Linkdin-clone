import styled from "styled-components";

const Rightside = (props) => {
  return (
    <FollowCard>
      <Title>
        <h2>DONE</h2>
      </Title>
    </FollowCard>
  );
};

const FollowCard = styled.div`
  height: 100px;
  width: 300px;

  margin-top: 80px;
  margin-left: 10px;
  background-color: #fff;
  border-radius: 5px;

  border: none;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 15%), 0 0 0 rgb(0 0 0 / 20%);
`;

const Title = styled.div`
  margin-top: 10px;
  margin-left: 15px;

  font-size: 16px;

  color: rgba(0, 0, 0, 0.6);
`;

//
export default Rightside;
