function UserProfile(props) {
  // props.name で外から渡された情報を受け取る
  return <h2>こんにちは, {props.name}さん！</h2>;
}

export { UserProfile };
