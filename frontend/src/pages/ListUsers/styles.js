import styled from 'styled-components'

export const Container = styled.div`
  background-color: #181f36;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
`

export const TopBackground = styled.div`
  background: linear-gradient(157deg, #fe7e5d 0%, #ff2525 100%);
  height: 30vh;
  width: 90vw;
  max-width: 800px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-height: 100%;
    max-width: 100%;
  }
`

export const Title = styled.h2`
  color: #fff;
  text-align: center;
  font-size: 38px;
  font-style: normal;
  font-weight: 600;
  margin-top: 30px;
`

export const ContainerUsers = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 30px 0;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`

export const CardUsers = styled.div`
  background-color: #252d4a;
  padding: 16px;
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  max-width: 380px;

  p {
    color: #fff;
    font-size: 14px;
    font-weight: 200;
  }

  h3 {
    color: #fff;
    font-size: 24px;
    margin-bottom: 3px;
    text-transform: capitalize;
  }

  .avatar-user {
    height: 80px;
  }
`

export const TrashIcon = styled.img`
  cursor: pointer;
  padding-left: 30px;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.5;
  }
`

export const Button = styled.button`
  border: none;
  background: linear-gradient(180deg, #fe7e5d 0%, #ff2525 100%);
  font-size: 16px;
  color: #fff;
  padding: 16px 32px;
  width: fit-content;
  cursor: pointer;
  border-radius: 30px;

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.5;
  }
`
