6
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, SafeAreaView
} from 'react-native';

const levels = [
  {
    name: 'Beginner',
    questions: [
      ['How many players are in a cricket team?', ['9','10','11','12'],2],
      ['Who is known as Captain Cool?', ['Virat','Dhoni','Rohit','Sachin'],1],
      ['How many balls are in an over?', ['4','5','6','8'],2],
      ['What is a score of 100 called?', ['Half-century','Century','Double','Duck'],1],
      ['Which country invented cricket?', ['India','Australia','England','Pakistan'],2],
      ['What is LBW?', ['Leg Before Wicket','Long Ball Wide','Last Bat Win','None'],0],
      ['How many stumps are there?', ['2','3','4','6'],1],
      ['What is a duck?', ['100 runs','Zero runs','50 runs','Six runs'],1],
      ['Which ball is used in cricket?', ['Football','Tennis ball only','Cricket ball','Basketball'],2],
      ['What does IPL stand for?', ['Indian Premier League','International Player League','Indian Play League','India Premier League'],0]
    ]
  },
  {
    name: 'Pro',
    questions: [
      ['Who scored the first ODI double century?', ['Rohit','Sachin','Virender Sehwag','Virat'],1],
      ['Who won the 2011 World Cup?', ['Australia','India','Sri Lanka','England'],1],
      ['What is a hat-trick?', ['3 wickets in 3 consecutive balls','3 sixes','3 centuries','3 catches'],0],
      ['Who is called the God of Cricket?', ['Dhoni','Kohli','Sachin','Kapil'],2],
      ['Where is Lord’s Cricket Ground?', ['India','England','Australia','South Africa'],1],
      ['What does DRS stand for?', ['Decision Review System','Direct Run Score','Double Review Score','None'],0],
      ['Which player is called Mr. 360?', ['AB de Villiers','Dhoni','Rohit','Bumrah'],0],
      ['How many overs are in an ODI innings?', ['20','40','50','60'],2],
      ['Who won the 2024 T20 World Cup?', ['Australia','India','England','South Africa'],1],
      ['What is a maiden over?', ['No runs conceded','Six runs','One wicket','No balls'],0]
    ]
  },
  {
    name: 'Legend',
    questions: [
      ['Who has the most international centuries?', ['Kohli','Sachin','Ponting','Sangakkara'],1],
      ['Who won the first Cricket World Cup?', ['India','Australia','West Indies','England'],2],
      ['Who is known as the Rawalpindi Express?', ['Shoaib Akhtar','Wasim Akram','Brett Lee','Waqar Younis'],0],
      ['Which team won the 2023 ODI World Cup?', ['India','Australia','England','New Zealand'],1],
      ['Who was the first Indian captain to win a T20 World Cup?', ['Dhoni','Kohli','Kapil Dev','Rohit'],0],
      ['What is the maximum score possible from one legal ball without overthrows?', ['4','6','7','8'],1],
      ['Who is famous for the helicopter shot?', ['Rohit','Dhoni','Yuvraj','Sehwag'],1],
      ['Which country hosted the 1996 World Cup final?', ['India','Pakistan','Sri Lanka','Australia'],2],
      ['Who has taken the most Test wickets?', ['Warne','Murali','Anderson','Kumble'],1],
      ['Which Indian bowler is called Boom Boom?', ['Shami','Bumrah','Ishant','Siraj'],1]
    ]
  }
];

export default function App() {
  const [name, setName] = useState('');
  const [screen, setScreen] = useState('login');
  const [level, setLevel] = useState(0);
  const [question, setQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = levels[level].questions[question];

  function answer(index) {
    if (index === current[2]) setScore(score + 1);
    if (question === 9) {
      setTotal(total + score + (index === current[2] ? 1 : 0));
      setFinished(true);
    } else {
      setQuestion(question + 1);
    }
  }

  function startLevel(i) {
    setLevel(i);
    setQuestion(0);
    setScore(0);
    setFinished(false);
    setScreen('quiz');
  }

  return (
    <SafeAreaView style={s.container}>
      {screen === 'login' && (
        <View style={s.center}>
          <Text style={s.logo}>🏏 CricX</Text>
          <Text style={s.subtitle}>THE ULTIMATE CRICKET QUIZ</Text>
          <TextInput
            style={s.input}
            placeholder="Enter your nickname"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />
          <TouchableOpacity style={s.button}
            onPress={() => name.trim() && setScreen('home')}>
            <Text style={s.buttonText}>PLAY AS GUEST</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'home' && (
        <ScrollView contentContainerStyle={s.content}>
          <Text style={s.logo}>🏏 CricX</Text>
          <Text style={s.subtitle}>WELCOME, {name.toUpperCase()}!</Text>
          <Text style={s.heading}>Choose Your Challenge</Text>
          {levels.map((item, i) => (
            <TouchableOpacity key={item.name}
              style={s.level}
              onPress={() => startLevel(i)}>
              <Text style={s.levelTitle}>{item.name}</Text>
              <Text style={s.small}>10 Cricket Questions</Text>
              <Text style={s.play}>PLAY →</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={s.button}
            onPress={() => setScreen('profile')}>
            <Text style={s.buttonText}>MY PROFILE</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'quiz' && !finished && (
        <View style={s.content}>
          <Text style={s.subtitle}>{levels[level].name.toUpperCase()}</Text>
          <Text style={s.heading}>Question {question + 1}/10</Text>
          <View style={s.progress}>
            <View style={[s.fill,{width: `${(question+1)*10}%`}]} />
          </View>
          <Text style={s.question}>{current[0]}</Text>
          {current[1].map((option,i) => (
            <TouchableOpacity key={i} style={s.option}
              onPress={() => answer(i)}>
              <Text style={s.optionText}>{String.fromCharCode(65+i)}. {option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {screen === 'quiz' && finished && (
        <View style={s.center}>
          <Text style={s.logo}>🏆 Result</Text>
          <Text style={s.heading}>You scored {score}/10</Text>
          <Text style={s.subtitle}>Great effort, {name}!</Text>
          <TouchableOpacity style={s.button}
            onPress={() => setScreen('home')}>
            <Text style={s.buttonText}>BACK TO HOME</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'profile' && (
        <View style={s.center}>
          <Text style={s.logo}>👤 Profile</Text>
          <Text style={s.heading}>{name}</Text>
          <Text style={s.subtitle}>TOTAL SCORE: {total}</Text>
          <TouchableOpacity style={s.button}
            onPress={() => setScreen('home')}>
            <Text style={s.buttonText}>BACK</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#07110D' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 25 },
  content: { flexGrow: 1, padding: 22, paddingTop: 35 },
  logo: { color: '#39E58C', fontSize: 38, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  subtitle: { color: '#A6B9AD', textAlign: 'center', fontSize: 13, marginBottom: 25 },
  heading: { color: 'white', fontSize: 23, fontWeight: 'bold', marginVertical: 20 },
  input: { width: '100%', backgroundColor: '#172820', color: 'white', padding: 16, borderRadius: 12, marginBottom: 18 },
  button: { backgroundColor: '#16A765', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  level: { backgroundColor: '#14251C', padding: 20, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#24553B' },
  levelTitle: { color: '#39E58C', fontSize: 22, fontWeight: 'bold' },
  small: { color: '#A6B9AD', marginTop: 7 },
  play: { color: 'white', textAlign: 'right', fontWeight: 'bold', marginTop: 10 },
  question: { color: 'white', fontSize: 22, fontWeight: 'bold', marginVertical: 30 },
  option: { backgroundColor: '#172820', padding: 17, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#24553B' },
  optionText: { color: 'white', fontSize: 16 },
  progress: { height: 7, backgroundColor: '#26372E', borderRadius: 5, overflow: 'hidden' },
  fill: { height: 7, backgroundColor: '#39E58C' }
});
