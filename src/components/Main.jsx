import styled from "styled-components";

const Main = (props) => {
  return <ShareBox>IN PROGRESS</ShareBox>;
};

const CommonCard = styled.div`
  overflow: hidden;
  margin-top: 80px;
  margin-left: 15px;

  background-color: #fff;
  border-radius: 5px;

  border: none;
  box-shadow: 0 0 0 1px rgba(0 0 0 /15%), 0 0 0 rgba(0 0 0 /20%);
`;
const ShareBox = styled(CommonCard)`

  height: 100px;
  width: 300px;
  
  color: #958b7b;
  background: white;

  div {
    button {
      outline: none;
      color: rgba(0, 0, 0, 0.6);
      font-size: 14px;
      line-height: 1.5;
      min-height: 4px;
      background: transparent;
      border: none;
      display: flex;
      font-weight: 100;
     
    }
    
      

      button {
       
        flex-grow: 1;
        border-radius: 35px;
     
        border: 1px solid rgba(0, 0, 0, 0.15);
        background-color: white;
       
      }
    }
    
    }
  }
`;

export default Main;
