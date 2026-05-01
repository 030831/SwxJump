const DIRS = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

const DRAW = "✦";

const MODES = {
  pipe: {
    title: "토끼 길찾기",
    subtitle: "길찾기",
    placeholder: "예: go_right(4)",
    numberLabel: "칸 수",
    commands: [
      cmd("go_up", "go_up()"),
      cmd("go_down", "go_down()"),
      cmd("go_left", "go_left()"),
      cmd("go_right", "go_right()"),
    ],
  },
  learn: {
    title: "파이썬 첫걸음",
    subtitle: "스스로 배우기",
    placeholder: "",
    numberLabel: "연습",
    commands: [],
  },
  stamp: {
    title: "문자 도형",
    subtitle: "반복문으로 출력하기",
    placeholder: `예:\nfor i in range(3):\n  print("${DRAW}", i + 1)`,
    numberLabel: "숫자",
    commands: [
      cmd("print_star", `print("${DRAW}", n)`),
      cmd("print_space", '앞 빈칸 붙이기'),
      cmd("for_grow", "반복문 만들기", false),
    ],
  },
};

const LEVELS = {
  pipe: [
    pipeLevel(5, [2, 0], [2, 4], [], [[2, 2, "사과"]], "오른쪽 4칸", "go_right(4)"),
    pipeLevel(5, [4, 0], [0, 4], [[3, 1], [2, 1], [1, 3]], [[2, 0, "당근"], [0, 2, "사과"]], "위쪽 4칸, 오른쪽 4칸", "go_up(4)\ngo_right(4)"),
    pipeLevel(6, [5, 0], [0, 5], [[4, 2], [3, 2], [2, 2], [1, 4]], [[5, 1, "사과"], [1, 3, "당근"]], "오른쪽 1칸, 위쪽 4칸, 오른쪽 2칸, 위쪽 1칸, 오른쪽 2칸", "go_right(1)\ngo_up(4)\ngo_right(2)\ngo_up(1)\ngo_right(2)"),
    pipeLevel(6, [0, 0], [5, 5], [[1, 1], [1, 2], [3, 3], [4, 3]], [[0, 4, "사과"], [3, 5, "당근"]], "오른쪽 5칸, 아래쪽 5칸", "go_right(5)\ngo_down(5)"),
    pipeLevel(7, [6, 0], [0, 6], [[5, 1], [4, 1], [3, 3], [2, 3], [1, 5]], [[2, 0, "당근"], [0, 3, "사과"]], "위쪽 6칸, 오른쪽 6칸", "go_up(6)\ngo_right(6)"),
    pipeLevel(7, [3, 0], [3, 6], [[3, 2], [2, 2], [4, 4]], [[1, 2, "사과"], [3, 4, "당근"]], "위쪽 2칸, 오른쪽 4칸, 아래쪽 2칸, 오른쪽 2칸", "go_up(2)\ngo_right(4)\ngo_down(2)\ngo_right(2)"),
    pipeLevel(7, [6, 3], [0, 3], [[4, 3], [3, 3], [2, 2], [2, 4]], [[4, 1, "당근"], [0, 2, "사과"]], "왼쪽 2칸, 위쪽 6칸, 오른쪽 2칸", "go_left(2)\ngo_up(6)\ngo_right(2)"),
    pipeLevel(7, [0, 6], [6, 0], [[1, 5], [2, 5], [3, 3], [4, 3], [5, 1]], [[0, 3, "사과"], [3, 0, "당근"]], "왼쪽 6칸, 아래쪽 6칸", "go_left(6)\ngo_down(6)"),
    pipeLevel(8, [7, 0], [0, 7], [[6, 2], [5, 2], [4, 4], [3, 4], [2, 6]], [[4, 1, "당근"], [0, 5, "사과"]], "오른쪽 1칸, 위쪽 7칸, 오른쪽 6칸", "go_right(1)\ngo_up(7)\ngo_right(6)"),
    pipeLevel(8, [7, 7], [0, 0], [[6, 5], [5, 5], [4, 3], [3, 3], [2, 1]], [[7, 3, "사과"], [3, 0, "당근"]], "왼쪽 7칸, 위쪽 7칸", "go_left(7)\ngo_up(7)"),
  ],
  learn: [
    learnLevel({
      name: "1. 화면에 문자 출력하기",
      badge: "print",
      goal: "print()로 문자를 화면에 보여 줍니다.",
      explanation: "프로그래밍 언어에는 파이썬이 있습니다. 이번 시간에는 화면에 문자를 출력하는 print()를 배웁니다. print()는 괄호 안에 문자를 넣어서 화면에 보여 주는 명령입니다.",
      example: 'print("안녕!")',
      task: 'print("안녕!")를 입력하세요.',
      summary: 'print("안녕!")를 그대로 입력하기',
      answer: 'print("안녕!")',
      hint: 'print, 괄호, 따옴표를 모두 확인하세요. print("안녕!")',
      checks: [outputEquals(["안녕!"])],
    }),
    learnLevel({
      name: "2. 숫자 더하기 출력하기",
      badge: "계산",
      goal: "print() 안에서 숫자를 더할 수 있습니다.",
      explanation: "파이썬은 글자만 출력하는 것이 아니라 숫자 계산도 할 수 있습니다. 예를 들어 print(3 + 5)는 3과 5를 더한 결과를 화면에 보여 줍니다. 이번에는 2와 7을 더하는 코드를 직접 써 봅니다.",
      example: "print(3 + 5)",
      task: "print(2 + 7)를 입력하세요.",
      summary: "print(2 + 7) 입력하기",
      answer: "print(2 + 7)",
      hint: "예: print(2 + 7) 처럼 숫자와 +를 괄호 안에 넣습니다.",
      checks: [printsExactAddition(2, 7)],
    }),
    learnLevel({
      name: "3. 글자를 저장하기",
      badge: "변수",
      goal: "변수는 값을 담는 이름표입니다.",
      explanation: "코드를 쓰다 보면 같은 값을 다시 사용하고 싶을 때가 있습니다. 그럴 때 변수라는 이름표를 만듭니다. name = \"민지\"는 name이라는 이름표에 민지를 넣는다는 뜻입니다.",
      example: 'name = "민지"',
      task: 'name이라는 이름표에 "민지"를 넣어 보세요.',
      summary: 'name = "민지" 입력하기',
      answer: 'name = "민지"',
      hint: 'name, =, "민지" 순서로 씁니다.',
      checks: [variableEquals("name", "민지")],
    }),
    learnLevel({
      name: "4. 저장한 글자 보여 주기",
      badge: "print",
      goal: "변수 이름을 print에 넣으면 저장한 값이 나옵니다.",
      explanation: "변수에 넣은 값을 확인하려면 print()를 다시 사용합니다. print(name)처럼 따옴표 없이 변수 이름을 넣으면, 파이썬은 name 안에 저장된 값을 찾아서 보여 줍니다.",
      example: 'name = "민지"\nprint(name)',
      task: "두 줄을 입력해 보세요.",
      summary: "name에 민지를 저장하고 print(name)으로 출력하기",
      answer: 'name = "민지"\nprint(name)',
      hint: "첫 줄에서 저장하고, 둘째 줄에서 print(name)을 씁니다.",
      checks: [variableEquals("name", "민지"), outputEquals(["민지"])],
    }),
    learnLevel({
      name: "5. 색깔 이름표 출력하기",
      badge: "변수",
      goal: "변수를 만들고 바로 출력해 봅니다.",
      explanation: "이번에는 name 대신 color라는 이름표를 사용합니다. 변수 이름은 우리가 정할 수 있습니다. color에 \"파랑\"을 넣고 print(color)를 쓰면 파랑이 출력됩니다.",
      example: 'color = "파랑"\nprint(color)',
      task: "예시 코드 두 줄을 그대로 입력해 보세요.",
      summary: 'color = "파랑" 다음 줄에 print(color) 입력하기',
      answer: 'color = "파랑"\nprint(color)',
      hint: '첫 줄은 color = "파랑", 둘째 줄은 print(color)입니다.',
      checks: [variableEquals("color", "파랑"), outputEquals(["파랑"])],
    }),
    learnLevel({
      name: "6. 같은 코드를 여러 번 쓰기",
      badge: "상황",
      goal: "반복문이 왜 필요한지 먼저 느껴 봅니다.",
      explanation: "친구 세 명에게 똑같이 안녕이라고 보여 주고 싶다면 print를 세 번 쓸 수 있습니다. 하지만 같은 코드가 계속 반복되면 쓰기도 힘들고 고치기도 불편합니다.",
      example: 'print("안녕")\nprint("안녕")\nprint("안녕")',
      task: 'print("안녕")을 세 줄 입력하세요.',
      summary: 'print("안녕")을 3번 입력하기',
      answer: 'print("안녕")\nprint("안녕")\nprint("안녕")',
      hint: "같은 print문을 줄마다 한 번씩, 모두 세 줄 씁니다.",
      checks: [manualRepeatedOutput("안녕", 3)],
    }),
    learnLevel({
      name: "7. 반복문으로 줄이기",
      badge: "for",
      goal: "for는 같은 일을 여러 번 하게 해 줍니다.",
      explanation: "방금처럼 같은 print를 여러 줄 쓰는 대신 for를 사용할 수 있습니다. for i in range(3):은 아래에 들여쓴 코드를 3번 실행하라는 뜻입니다.",
      example: 'for i in range(3):\n  print("안녕")',
      task: "반복문으로 안녕을 3번 출력하세요.",
      summary: 'for i in range(3): 아래에 print("안녕") 쓰기',
      answer: 'for i in range(3):\n  print("안녕")',
      hint: "첫 줄 끝에는 : 를 쓰고, 둘째 줄 앞에는 빈칸을 넣습니다.",
      checks: [forRepeatedOutput("안녕", 3)],
    }),
    learnLevel({
      name: "8. 반복 횟수 바꾸기",
      badge: "range",
      goal: "range() 안의 숫자로 반복 횟수를 정합니다.",
      explanation: "range(3)은 3번 반복, range(5)는 5번 반복입니다. 같은 코드를 더 많이 실행하고 싶을 때는 range 안의 숫자를 바꾸면 됩니다.",
      example: 'for i in range(5):\n  print("파이썬")',
      task: "파이썬을 5번 출력하세요.",
      summary: 'range(5)를 사용해서 print("파이썬") 5번 출력하기',
      answer: 'for i in range(5):\n  print("파이썬")',
      hint: "range(5)를 쓰면 아래 코드가 5번 실행됩니다.",
      checks: [forRepeatedOutput("파이썬", 5)],
    }),
    learnLevel({
      name: "9. 반복 숫자 보기",
      badge: "i",
      goal: "반복문 안의 i는 반복할 때마다 바뀝니다.",
      explanation: "for i in range(3):에서 i는 0, 1, 2로 바뀝니다. i를 출력하면 반복이 어떻게 움직이는지 눈으로 볼 수 있습니다.",
      example: "for i in range(3):\n  print(i)",
      task: "i가 0, 1, 2로 출력되게 입력하세요.",
      summary: "range(3) 반복문 안에서 print(i) 입력하기",
      answer: "for i in range(3):\n  print(i)",
      hint: "따옴표 없이 print(i)를 써야 숫자가 바뀝니다.",
      checks: [loopOutputEquals(["0", "1", "2"], 3)],
    }),
    learnLevel({
      name: "10. 1부터 5까지 출력하기",
      badge: "심화",
      goal: "i에 1을 더해서 원하는 숫자를 만듭니다.",
      explanation: "파이썬의 range(5)는 i를 0부터 4까지 바꿉니다. 우리가 1부터 5까지 보고 싶다면 print(i + 1)을 쓰면 됩니다.",
      example: "for i in range(5):\n  print(i + 1)",
      task: "1, 2, 3, 4, 5가 한 줄씩 출력되게 입력하세요.",
      summary: "range(5)와 print(i + 1)로 1부터 5까지 출력하기",
      answer: "for i in range(5):\n  print(i + 1)",
      hint: "i는 0부터 시작하므로 출력할 때 i + 1을 씁니다.",
      checks: [loopOutputEquals(["1", "2", "3", "4", "5"], 5)],
    }),
  ],
  stamp: [
    stampLevel("별 하나", "한 줄에 별 1개", `print("${DRAW}", 1)`, 1, "print로 한 줄을 출력합니다."),
    stampLevel("별 두 개", "한 줄에 별 2개", `print("${DRAW}", 2)`, 1, "숫자를 바꾸면 출력 개수가 바뀝니다."),
    stampLevel("별 세 개", "한 줄에 별 3개", `print("${DRAW}", 3)`, 1, "숫자 버튼을 고른 뒤 print를 눌러 보세요."),
    stampLevel("두 줄 출력", "별 1개를 두 줄", `print("${DRAW}", 1)\nprint("${DRAW}", 1)`, 2, "print 한 줄이 화면 한 줄입니다."),
    stampLevel("세 줄 출력", "별 1개를 세 줄", `print("${DRAW}", 1)\nprint("${DRAW}", 1)\nprint("${DRAW}", 1)`, 3, "같은 코드가 반복됩니다."),
    stampLevel("1-2 계단", "첫 줄 1개, 둘째 줄 2개", `print("${DRAW}", 1)\nprint("${DRAW}", 2)`, 2, "줄마다 숫자가 달라집니다."),
    stampLevel("1-2-3 계단", "1, 2, 3개", `for i in range(3):\n  print("${DRAW}", i + 1)`, 2, "반복문으로 3줄을 만들어 보세요."),
    stampLevel("1-2-3-4 계단", "1부터 4까지", `for i in range(4):\n  print("${DRAW}", i + 1)`, 2, "range(4)는 4번 반복합니다."),
    stampLevel("1-2-3-4-5 계단", "1부터 5까지", `for i in range(5):\n  print("${DRAW}", i + 1)`, 2, "i + 1로 1,2,3,4,5를 만듭니다."),
    stampLevel("두꺼운 기둥", "별 3개를 4줄", `for i in range(4):\n  print("${DRAW}", 3)`, 2, "같은 줄을 여러 번 반복합니다."),
    stampLevel("사각형", "별 5개를 4줄", `for i in range(4):\n  print("${DRAW}", 5)`, 2, "반복 횟수와 출력 개수를 분리해서 생각합니다."),
    stampLevel("내려가는 계단", "5,4,3,2,1", `for i in range(5):\n  print("${DRAW}", 5 - i)`, 2, "5 - i로 숫자가 줄어듭니다."),
    stampLevel("작은 산", "1,2,3,2,1", `for i in range(3):\n  print("${DRAW}", i + 1)\nfor i in range(2):\n  print("${DRAW}", 2 - i)`, 4, "올라가는 반복과 내려가는 반복을 이어 붙입니다."),
    stampLevel("긴 산", "1부터 5까지 갔다가 1까지", `for i in range(5):\n  print("${DRAW}", i + 1)\nfor i in range(4):\n  print("${DRAW}", 4 - i)`, 4, "두 반복문의 방향을 다르게 만듭니다."),
    stampLevel("왼쪽 빈 산", "빈칸 뒤에 1,2,3개", `for i in range(3):\n  print(" ", 2 - i)\n  print("${DRAW}", i + 1)`, 3, "빈칸을 먼저 붙이고 별을 출력합니다."),
    stampLevel("피라미드", "1,3,5개를 가운데로", `for i in range(3):\n  print(" ", 2 - i)\n  print("${DRAW}", 2 * i + 1)`, 3, "별 개수는 1,3,5처럼 홀수로 커집니다."),
    stampLevel("큰 피라미드", "1,3,5,7개", `for i in range(4):\n  print(" ", 3 - i)\n  print("${DRAW}", 2 * i + 1)`, 3, "공백은 줄고 별은 늘어납니다."),
    stampLevel("다이아몬드", "1,3,5,3,1", `for i in range(3):\n  print(" ", 2 - i)\n  print("${DRAW}", 2 * i + 1)\nfor i in range(2):\n  print(" ", i + 1)\n  print("${DRAW}", 3 - 2 * i)`, 6, "피라미드와 뒤집힌 피라미드를 합칩니다."),
    stampLevel("사진 속 피라미드", "1,3,5,7,9개", `for i in range(5):\n  print(" ", 4 - i)\n  print("${DRAW}", 2 * i + 1)`, 3, "사진처럼 큰 피라미드를 만듭니다."),
    stampLevel("모래시계", "9,7,5,3,1,3,5,7,9", `for i in range(5):\n  print(" ", i)\n  print("${DRAW}", 9 - 2 * i)\nfor i in range(4):\n  print(" ", 3 - i)\n  print("${DRAW}", 3 + 2 * i)`, 6, "줄어드는 반복과 커지는 반복을 연결합니다."),
  ],
};

const INTRO = {
  pipe: () => `
    <section class="intro-single">
      <div>
        <p class="eyebrow">게임 방법</p>
        <h2>함수로 길을 찾아갑니다</h2>
        <div class="intro-reading">
          <section>
            <h3>이 게임은 무엇을 하나요?</h3>
            <p>토끼 길찾기는 보드 위의 토끼를 출발 지점에서 도착 지점까지 움직이는 게임입니다. 마우스로 토끼를 직접 끄는 것이 아니라, 코드로 이동 명령을 적어서 토끼가 따라가게 만듭니다.</p>
            <p>코드를 실행하면 토끼는 사람이 적어 둔 명령을 위에서 아래로 하나씩 읽습니다. 그래서 코드를 쓰기 전에는 먼저 보드를 보고, 토끼가 어느 방향으로 몇 칸 움직여야 하는지 생각해야 합니다.</p>
          </section>
          <section>
            <h3>함수는 무엇인가요?</h3>
            <p>함수는 컴퓨터에게 시킬 일을 이름으로 정해 둔 명령입니다. 이 게임에서는 <code>go_right()</code>, <code>go_left()</code>, <code>go_up()</code>, <code>go_down()</code> 같은 함수가 있습니다.</p>
            <p>예를 들어 <code>go_right(3)</code>은 오른쪽으로 3칸 이동하라는 뜻입니다. 괄호 안의 숫자는 몇 칸 움직일지 알려 주는 값입니다. 숫자를 바꾸면 같은 방향으로 움직이는 칸 수도 바뀝니다.</p>
          </section>
          <section>
            <h3>코드는 어떤 순서로 실행되나요?</h3>
            <p>코드는 항상 위에서 아래로 실행됩니다. 첫 줄에 <code>go_right(3)</code>을 쓰고 둘째 줄에 <code>go_up(2)</code>를 쓰면, 토끼는 먼저 오른쪽으로 3칸 간 뒤 위로 2칸 갑니다.</p>
            <p>순서가 바뀌면 토끼가 가는 길도 달라집니다. 같은 명령을 사용해도 줄의 순서가 다르면 결과가 달라질 수 있으므로, 길을 머릿속으로 먼저 따라가 보는 것이 중요합니다.</p>
          </section>
          <section>
            <h3>어떻게 문제를 풀면 좋나요?</h3>
            <p>먼저 출발과 도착 위치를 찾습니다. 그 다음 한 번에 도착하려고 하지 말고, 오른쪽으로 몇 칸, 위로 몇 칸처럼 큰 이동을 나누어 생각합니다.</p>
            <p>사과와 당근은 지나가도 되는 표시이고, 벽은 지나갈 수 없습니다. 토끼가 벽에 막히거나 보드 밖으로 나가면 실패합니다. 실패했을 때는 전체 코드를 지우기보다, 어느 줄에서 잘못 움직였는지 찾아 그 줄만 고쳐 봅니다.</p>
          </section>
        </div>
        <pre class="intro-code">go_right(3)
go_up(2)</pre>
      </div>
    </section>
  `,
  learn: () => `
    <section class="intro-single">
      <div>
        <p class="eyebrow">학습 과정</p>
        <h2>파이썬을 처음부터 차근차근 배웁니다</h2>
        <div class="intro-reading">
          <section>
            <h3>프로그래밍은 무엇인가요?</h3>
            <p>프로그래밍은 컴퓨터가 할 일을 사람이 순서대로 적어 주는 일입니다. 컴퓨터는 사람처럼 눈치로 알아듣지 못하기 때문에, 해야 할 일을 정확한 순서와 약속된 말로 알려 주어야 합니다.</p>
            <p>예를 들어 “인사해 줘”라고 말하는 대신 <code>print("안녕!")</code>처럼 컴퓨터가 이해할 수 있는 모양으로 적습니다. 이렇게 적은 명령들이 모이면 프로그램이 됩니다.</p>
          </section>
          <section>
            <h3>코딩은 어떻게 하나요?</h3>
            <p>코딩은 프로그래밍 언어로 명령을 직접 쓰는 활동입니다. 코드를 쓰고, 실행하고, 결과를 확인하고, 틀린 부분을 고치는 과정을 반복합니다.</p>
            <p>처음부터 긴 코드를 잘 쓰려고 하기보다 한 줄을 쓰고 실행해 보는 것이 좋습니다. 결과가 예상과 다르면 코드를 다시 읽고, 괄호나 따옴표처럼 빠진 부분이 없는지 확인합니다.</p>
          </section>
          <section>
            <h3>파이썬은 무엇인가요?</h3>
            <p>파이썬은 프로그래밍 언어 중 하나입니다. 문장 모양이 비교적 읽기 쉽고, 짧은 코드로도 바로 결과를 볼 수 있어서 처음 코딩을 배울 때 자주 사용합니다.</p>
            <p>파이썬에서도 약속된 문법을 지켜야 합니다. 괄호, 따옴표, 들여쓰기 같은 작은 모양이 달라지면 컴퓨터가 코드를 이해하지 못할 수 있습니다.</p>
          </section>
          <section>
            <h3>print()는 무엇이고 어떻게 쓰나요?</h3>
            <p><code>print()</code>는 괄호 안에 넣은 내용을 콘솔 화면에 보여 주는 명령입니다. 문자를 출력할 때는 글자를 따옴표로 감싸서 <code>print("안녕!")</code>처럼 씁니다.</p>
            <p>따옴표는 “이 안의 내용은 글자입니다”라고 알려 주는 표시입니다. 따옴표가 빠지면 파이썬은 그 말을 변수 이름이나 다른 코드로 생각할 수 있습니다.</p>
          </section>
          <section>
            <h3>계산은 무엇이고 어떻게 쓰나요?</h3>
            <p>계산은 숫자를 더하거나 빼서 새로운 값을 만드는 일입니다. 파이썬에서는 <code>print(3 + 5)</code>처럼 괄호 안에 계산식을 넣을 수 있습니다.</p>
            <p>이 코드를 실행하면 파이썬은 먼저 3과 5를 더하고, 그 결과인 8을 콘솔에 보여 줍니다. 숫자 계산을 할 때 숫자는 따옴표로 감싸지 않습니다.</p>
          </section>
          <section>
            <h3>변수는 무엇이고 어떻게 쓰나요?</h3>
            <p>변수는 값을 담아 두는 이름표입니다. <code>name = "민지"</code>라고 쓰면 name이라는 이름표에 민지라는 글자가 저장됩니다.</p>
            <p>저장한 값은 다시 꺼내 쓸 수 있습니다. <code>print(name)</code>을 실행하면 name 안에 들어 있는 민지가 출력됩니다. 변수는 같은 값을 여러 번 쓰거나 나중에 바꿔야 할 때 코드를 깔끔하게 만들어 줍니다.</p>
          </section>
          <section>
            <h3>for 반복문은 무엇이고 어떻게 쓰나요?</h3>
            <p>반복문은 같은 일을 여러 번 해야 할 때 쓰는 코드입니다. <code>print("안녕")</code>을 세 번 쓰면 안녕이 세 번 나오지만, 같은 줄을 계속 쓰면 코드가 길어집니다.</p>
            <p><code>for i in range(3):</code>이라고 쓰면 아래에 들여쓴 코드를 3번 실행합니다. 이때 들여쓰기는 “이 코드는 반복문 안에 들어 있습니다”라는 표시입니다.</p>
          </section>
          <section>
            <h3>이 학습은 어떻게 진행하나요?</h3>
            <p>각 단계에서 설명을 읽고 오른쪽 코드 입력 칸에 직접 코드를 씁니다. 확인하기를 누르면 콘솔 결과와 성공 또는 실패가 표시됩니다.</p>
            <p>정답이면 잠시 결과를 보여 준 뒤 다음 단계로 넘어갑니다. 실패해도 괜찮습니다. 콘솔 결과와 힌트를 보고 한 글자씩 고치면서 다시 실행하면 됩니다.</p>
          </section>
        </div>
        <pre class="intro-code">print("안녕!")
color = "파랑"
print(color)</pre>
      </div>
    </section>
  `,
  stamp: () => `
    <section class="intro-single">
      <div>
        <p class="eyebrow">게임 방법</p>
        <h2>코드로 문자 도형을 만듭니다</h2>
        <div class="intro-reading">
          <section>
            <h3>문자 도형은 무엇인가요?</h3>
            <p>문자 도형은 별이나 글자 같은 문자를 여러 줄로 출력해서 만든 그림입니다. 종이에 점을 찍어 그림을 만들듯이, 화면에는 문자를 한 줄씩 출력해서 모양을 만듭니다.</p>
            <p>이 게임에서는 별 문자를 사용해서 계단, 사각형, 피라미드 같은 모양을 만듭니다. 컴퓨터는 그림 전체를 한 번에 이해하지 않고, 코드가 알려 준 순서대로 한 줄씩 출력합니다.</p>
          </section>
          <section>
            <h3>print는 무엇이고 어떻게 쓰나요?</h3>
            <p><code>print</code>는 화면에 한 줄을 출력하는 명령입니다. 이 게임에서는 <code>print("${DRAW}", 3)</code>처럼 쓰면 별을 3개 출력해서 한 줄을 만듭니다.</p>
            <p>처음 단계에서는 print를 직접 여러 번 써 봅니다. 한 줄에 별이 몇 개 들어가는지, 다음 줄에서는 별 개수가 어떻게 바뀌는지 눈으로 확인하는 것이 중요합니다.</p>
          </section>
          <section>
            <h3>for 반복문은 무엇인가요?</h3>
            <p>for 반복문은 같은 일을 정해진 횟수만큼 반복할 때 쓰는 코드입니다. 도형이 커지면 비슷한 출력이 여러 줄 반복되므로, 반복문을 사용하면 코드를 짧고 읽기 쉽게 만들 수 있습니다.</p>
            <p>예를 들어 별이 1개, 2개, 3개처럼 늘어나는 계단은 줄마다 숫자만 바뀌고 규칙은 같습니다. 이런 상황이 반복문을 쓰기 좋은 상황입니다.</p>
          </section>
          <section>
            <h3>for는 어떻게 쓰나요?</h3>
            <p><code>for i in range(3):</code>은 아래에 들여쓴 코드를 3번 실행하라는 뜻입니다. 첫 줄 끝의 콜론 <code>:</code>은 “아래에 반복할 코드가 이어집니다”라는 표시입니다.</p>
            <p>반복할 코드는 다음 줄에 들여써야 합니다. 들여쓴 줄은 반복문 안에 들어간 코드이고, 들여쓰지 않은 줄은 반복문 밖의 코드입니다.</p>
          </section>
          <section>
            <h3>i는 무엇인가요?</h3>
            <p><code>for i in range(3):</code>에서 i는 반복이 진행될 때마다 바뀌는 숫자입니다. 처음에는 0, 다음에는 1, 마지막에는 2가 됩니다.</p>
            <p>그래서 <code>print("${DRAW}", i + 1)</code>을 쓰면 첫 번째 줄에는 1개, 두 번째 줄에는 2개, 세 번째 줄에는 3개의 별을 출력할 수 있습니다. i를 이용하면 줄마다 달라지는 숫자를 만들 수 있습니다.</p>
          </section>
          <section>
            <h3>무엇을 관찰하나요?</h3>
            <p>각 줄의 별 개수가 커지는지, 줄어드는지, 빈칸이 필요한지 살펴보세요. 피라미드처럼 가운데를 맞춰야 하는 도형은 별 앞에 빈칸을 출력해야 합니다.</p>
            <p>중요한 것은 코드를 외우는 것이 아니라 규칙을 찾는 것입니다. 규칙을 찾으면 더 큰 도형도 짧은 코드로 만들 수 있습니다.</p>
          </section>
        </div>
        <pre class="intro-code">for i in range(3):
  print("${DRAW}", i + 1)</pre>
      </div>
    </section>
  `,
};

function cmd(value, label, counted = true, insert = null, inline = false) {
  return { value, label, counted, insert, inline };
}

function learnLevel(level) {
  return level;
}

function normalizeCode(value) {
  return value
    .trim()
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

function outputEquals(expected) {
  return (source, result) => result.output.join("\n") === expected.join("\n");
}

function variableEquals(name, expected) {
  return (source, result) => result.variables[name] === expected;
}

function printsExactAddition(left, right) {
  return (source, result) => {
    const pattern = new RegExp(`^print\\(\\s*${left}\\s*\\+\\s*${right}\\s*\\)$`);
    return pattern.test(normalizeCode(source)) && result.output.join("") === String(left + right);
  };
}

function manualRepeatedOutput(text, count) {
  return (source, result) => !/\bfor\b/.test(source) && result.output.length === count && result.output.every((line) => line === text);
}

function forRepeatedOutput(text, count) {
  return (source, result) => {
    const hasLoop = new RegExp(`for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*${count}\\s*\\)\\s*:`).test(source);
    return hasLoop && result.output.length === count && result.output.every((line) => line === text);
  };
}

function loopOutputEquals(expected, count) {
  return (source, result) => {
    const hasLoop = new RegExp(`for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*${count}\\s*\\)\\s*:`).test(source);
    return hasLoop && result.output.join("\n") === expected.join("\n");
  };
}

function pipeLevel(size, start, goal, walls, bonuses, hint, answer) {
  return {
    size,
    start,
    goal,
    walls,
    bonuses: bonuses.map(([row, col, label]) => ({ row, col, label })),
    hint,
    answer,
    maxSteps: countMoves(answer) + 6,
  };
}

function stampLevel(name, hint, answer, maxCommands, guide) {
  return { name, hint, answer, maxCommands, guide, target: executePrintProgram(answer) };
}

function countMoves(answer) {
  return [...answer.matchAll(/go_(?:up|down|left|right)\((\d+)\)/g)].reduce((sum, match) => sum + Number(match[1]), 1);
}

const homeScreen = document.querySelector("#homeScreen");
const introScreen = document.querySelector("#introScreen");
const gameScreen = document.querySelector("#gameScreen");
const introModeTitle = document.querySelector("#introModeTitle");
const introModeSubtitle = document.querySelector("#introModeSubtitle");
const introContent = document.querySelector("#introContent");
const introHome = document.querySelector("#introHome");
const startGame = document.querySelector("#startGame");
const boardEl = document.querySelector("#board");
const codeInput = document.querySelector("#codeInput");
const codePanel = document.querySelector(".code-panel");
const codePanelTitle = document.querySelector(".panel-head h2");
const codeSummary = document.querySelector("#codeSummary");
const consoleOutput = document.querySelector("#consoleOutput");
const statusEl = document.querySelector("#status");
const modeTitle = document.querySelector("#modeTitle");
const modeSubtitle = document.querySelector("#modeSubtitle");
const levelName = document.querySelector("#levelName");
const runCode = document.querySelector("#runCode");
const resetCode = document.querySelector("#resetCode");
const hintButton = document.querySelector("#hintButton");
const answerButton = document.querySelector("#answerButton");
const undoButton = document.querySelector("#undoButton");
const backHome = document.querySelector("#backHome");
const prevLevel = document.querySelector("#prevLevel");
const nextLevel = document.querySelector("#nextLevel");
const commandGrid = document.querySelector("#commandGrid");
const stepPicker = document.querySelector("#stepPicker");
const stepPickerLabel = stepPicker.querySelector("span");
const successOverlay = document.querySelector("#successOverlay");
const successText = document.querySelector("#successText");
const successClose = document.querySelector("#successClose");

let currentMode = "pipe";
let currentLevel = 0;
let selectedCount = 1;
let cursor = { row: 0, col: 0 };
let previousCursor = { row: 0, col: 0 };
let trail = new Set();
let learnState = { checked: false, output: [], ran: false, feedback: "", feedbackType: "" };
let stampState = { lines: [], active: -1 };
let history = [];
let isProgrammaticChange = false;
let isRunning = false;
let learnAdvanceTimer = null;

function keyOf(row, col) {
  return `${row},${col}`;
}

function fromKey(key) {
  const [row, col] = key.split(",").map(Number);
  return { row, col };
}

function current() {
  return LEVELS[currentMode][currentLevel];
}

function meta() {
  return MODES[currentMode];
}

function wallSet(levelData) {
  return new Set((levelData.walls || []).map(([row, col]) => keyOf(row, col)));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function saveHistory() {
  if (history[history.length - 1] !== codeInput.value) {
    history.push(codeInput.value);
    if (history.length > 60) history.shift();
  }
}

function setCode(value, remember = true) {
  if (remember) saveHistory();
  isProgrammaticChange = true;
  codeInput.value = value;
  isProgrammaticChange = false;
}

function selectMode(mode) {
  currentMode = mode;
  currentLevel = 0;
  homeScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
  renderIntro();
}

function startSelectedGame() {
  introScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  loadLevel(0);
}

function goHome() {
  introScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
}

function renderIntro() {
  introModeTitle.textContent = currentMode === "learn" ? `${meta().title} 안내` : `${meta().title} 방법`;
  introModeSubtitle.textContent = meta().subtitle;
  introContent.innerHTML = INTRO[currentMode]();
}

function loadLevel(index) {
  if (learnAdvanceTimer) {
    clearTimeout(learnAdvanceTimer);
    learnAdvanceTimer = null;
  }
  currentLevel = (index + LEVELS[currentMode].length) % LEVELS[currentMode].length;
  history = [];
  setCode("", false);
  applyModeUi();
  resetState();
  setStatus(initialStatus(), "idle");
  render();
}

function applyModeUi() {
  modeTitle.textContent = meta().title;
  modeSubtitle.textContent = meta().subtitle;
  codePanelTitle.textContent = currentMode === "learn" ? "코드 입력" : "코드";
  levelName.textContent = `${currentLevel + 1}/${LEVELS[currentMode].length}`;
  codeInput.placeholder = meta().placeholder;
  codePanel.classList.toggle("learn-code-panel", currentMode === "learn");
  codeSummary.classList.toggle("hidden", currentMode !== "learn");
  consoleOutput.classList.toggle("hidden", currentMode !== "learn");
  stepPickerLabel.textContent = meta().numberLabel;
  stepPicker.classList.toggle("hidden", currentMode === "learn");
  commandGrid.classList.toggle("hidden", currentMode === "learn");
  runCode.textContent = currentMode === "learn" ? "확인하기" : "실행";
  syncCountButtons();
  commandGrid.innerHTML = "";
  if (currentMode !== "learn") {
    codeSummary.innerHTML = "";
    consoleOutput.innerHTML = "";
  }

  commandsForCurrentMode().filter(commandVisible).forEach((command) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = command.label;
    button.addEventListener("click", () => insertCommand(command));
    commandGrid.append(button);
  });
}

function commandsForCurrentMode() {
  return currentMode === "learn" ? current().commands || [] : meta().commands;
}

function commandVisible(command) {
  return true;
}

function initialStatus() {
  if (currentMode === "pipe") return "토끼가 도착까지 갈 수 있게 길을 연결하세요.";
  if (currentMode === "learn") return "코드를 입력한 뒤 확인하기를 누르세요.";
  return `${current().name}: 반복문으로 출력하세요.`;
}

function resetState() {
  const levelData = current();
  if (currentMode === "pipe") {
    cursor = { row: levelData.start[0], col: levelData.start[1] };
    previousCursor = { ...cursor };
    trail = new Set([keyOf(cursor.row, cursor.col)]);
  } else if (currentMode === "learn") {
    learnState = { checked: false, output: [], ran: false, feedback: "", feedbackType: "" };
  } else {
    stampState = { lines: [], active: -1 };
  }
}

function setStatus(message, type = "idle") {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
}

function showSuccess(message) {
  successText.textContent = message;
  successOverlay.classList.remove("hidden");
}

function moveOne(dirName) {
  const levelData = current();
  const dir = DIRS[dirName];
  const next = { row: cursor.row + dir.row, col: cursor.col + dir.col };
  if (next.row < 0 || next.row >= levelData.size || next.col < 0 || next.col >= levelData.size) throw new Error("보드 밖으로 나갔습니다.");
  if (wallSet(levelData).has(keyOf(next.row, next.col))) throw new Error("벽에 막혔습니다.");
  previousCursor = { ...cursor };
  cursor = next;
  trail.add(keyOf(cursor.row, cursor.col));
}

function tokenizePipe(source) {
  return tokenizeCounted(source, /go_(up|down|left|right)\s*\(\s*(\d*)\s*\)|\/\/.*|#[^\n]*|\s+|./g);
}

function tokenizeCounted(source, pattern) {
  const tokens = [];
  let match;
  while ((match = pattern.exec(source))) {
    const text = match[0];
    if (/^\s+$/.test(text) || text.startsWith("//") || text.startsWith("#")) continue;
    if (!match[1]) throw new Error(`알 수 없는 코드: ${text}`);
    const count = match[2] === "" ? 1 : Number(match[2]);
    if (!Number.isInteger(count) || count < 1 || count > 20) throw new Error("숫자는 1부터 20까지 가능합니다.");
    tokens.push({ type: match[1], count });
  }
  return tokens;
}

async function runPipe(source) {
  resetState();
  render();
  const commands = tokenizePipe(source);
  for (const command of commands) {
    for (let i = 0; i < command.count; i += 1) {
      moveOne(command.type);
      render();
      await sleep(210);
    }
  }
  const goalKey = keyOf(current().goal[0], current().goal[1]);
  if (keyOf(cursor.row, cursor.col) !== goalKey) throw new Error("도착까지 가야 합니다.");
  if (trail.size > current().maxSteps) throw new Error(`${current().maxSteps}칸 안으로 줄여 보세요.`);
  return "길찾기 완성";
}

function executeLearnProgram(source) {
  const rawLines = source.split(/\r?\n/);
  const variables = {};
  const output = [];

  function runStatement(line) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    const assignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch) {
      variables[assignMatch[1]] = evaluateLearnExpression(assignMatch[2], variables);
      return;
    }

    const printMatch = trimmed.match(/^print\s*\((.*)\)\s*$/);
    if (printMatch) {
      output.push(String(evaluateLearnExpression(printMatch[1], variables)));
      return;
    }

    throw new Error(`아직 배운 코드 모양이 아닙니다: ${trimmed}`);
  }

  for (let index = 0; index < rawLines.length; index += 1) {
    const line = rawLines[index];
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const forMatch = line.trim().match(/^for\s+([A-Za-z_]\w*)\s+in\s+range\s*\(([^)]*)\)\s*:\s*$/);
    if (forMatch) {
      const loopName = forMatch[1];
      const count = evaluateLearnExpression(forMatch[2], variables);
      if (!Number.isInteger(count) || count < 0 || count > 20) throw new Error("range 안에는 0부터 20까지의 숫자를 넣어 주세요.");
      const block = [];
      while (rawLines[index + 1] && /^\s+/.test(rawLines[index + 1])) {
        index += 1;
        block.push(rawLines[index]);
      }
      if (block.length === 0) throw new Error("반복할 코드를 다음 줄에 들여써 주세요.");
      for (let value = 0; value < count; value += 1) {
        variables[loopName] = value;
        block.forEach(runStatement);
      }
      continue;
    }

    if (/^\s/.test(line)) throw new Error("들여쓰기는 반복문 안에서만 사용해 주세요.");
    runStatement(line);
  }

  return { output, variables };
}

function evaluateLearnExpression(source, variables) {
  const text = source.trim();
  const tokens = text.match(/"[^"]*"|'[^']*'|\d+|[A-Za-z_]\w*|[()+\-]/g) || [];
  if (tokens.join("").replace(/\s/g, "") !== text.replace(/\s/g, "")) throw new Error(`계산식을 확인해 주세요: ${source}`);
  let index = 0;

  function parseAdd() {
    let value = parseAtom();
    while (tokens[index] === "+" || tokens[index] === "-") {
      const operator = tokens[index];
      index += 1;
      const right = parseAtom();
      if (operator === "+") {
        value = typeof value === "string" || typeof right === "string" ? `${value}${right}` : value + right;
      } else {
        if (typeof value === "string" || typeof right === "string") throw new Error("글자는 뺄셈할 수 없습니다.");
        value -= right;
      }
    }
    return value;
  }

  function parseAtom() {
    const token = tokens[index];
    if (token === "(") {
      index += 1;
      const value = parseAdd();
      if (tokens[index] !== ")") throw new Error("괄호를 확인해 주세요.");
      index += 1;
      return value;
    }
    if (/^"[^"]*"$|^'[^']*'$/.test(token || "")) {
      index += 1;
      return token.slice(1, -1);
    }
    if (/^\d+$/.test(token || "")) {
      index += 1;
      return Number(token);
    }
    if (/^[A-Za-z_]\w*$/.test(token || "")) {
      if (!(token in variables)) throw new Error(`${token}에는 아직 값이 없습니다.`);
      index += 1;
      return variables[token];
    }
    throw new Error(`계산식을 확인해 주세요: ${source}`);
  }

  const value = parseAdd();
  if (index !== tokens.length) throw new Error(`계산식을 확인해 주세요: ${source}`);
  return value;
}

async function runLearn(source) {
  const levelData = current();
  learnState.ran = true;
  learnState.output = [];
  learnState.checked = false;
  learnState.feedback = "";
  learnState.feedbackType = "";
  let result;
  try {
    result = executeLearnProgram(source);
  } catch (error) {
    learnState.feedback = `실패: ${error.message}`;
    learnState.feedbackType = "error";
    render();
    throw error;
  }
  learnState.output = result.output;
  const passed = levelData.checks.every((check) => check(source, result));
  learnState.checked = passed;
  const hasNextLevel = currentLevel + 1 < LEVELS.learn.length;
  learnState.feedback = passed
    ? hasNextLevel
      ? "성공: 코드가 목표와 맞습니다. 잠시 후 다음 단계로 이동합니다."
      : "성공: 파이썬 첫걸음 10단계를 모두 완료했습니다."
    : "실패: 콘솔 결과와 현재 할 일을 다시 확인해 보세요.";
  learnState.feedbackType = passed ? "success" : "error";
  render();
  await sleep(180);
  if (!passed) throw new Error("아직 맞지 않습니다. 설명과 힌트를 보고 다시 시도해 보세요.");
  return "성공입니다. 콘솔 결과를 확인하세요.";
}

async function runStamp(source) {
  const lines = executePrintProgram(source);
  if (countCodeLines(source) > current().maxCommands) throw new Error(current().guide || "반복문으로 더 짧게 해결해 보세요.");
  stampState = { lines: [], active: -1 };
  render();
  for (let i = 0; i < lines.length; i += 1) {
    stampState.lines.push(lines[i]);
    stampState.active = i;
    render();
    await sleep(230);
  }
  if (lines.join("\n") !== current().target.join("\n")) throw new Error("목표 도형과 다릅니다.");
  return "도형 완성";
}

function executePrintProgram(source) {
  const rawLines = source.split(/\r?\n/);
  const output = [];
  const pending = { prefix: "" };
  for (let index = 0; index < rawLines.length; index += 1) {
    const line = rawLines[index];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const forMatch = line.trim().match(/^for\s+i\s+in\s+range\s*\(([^)]*)\)\s*:\s*$/);
    if (forMatch) {
      const [start, end, step] = parseRange(forMatch[1]);
      if (step === 0) throw new Error("range의 step은 0일 수 없습니다.");
      const block = [];
      while (rawLines[index + 1] && /^\s+/.test(rawLines[index + 1])) {
        index += 1;
        block.push(rawLines[index].trim());
      }
      for (let i = start; step > 0 ? i < end : i > end; i += step) {
        block.forEach((blockLine) => executePrintLine(blockLine, output, i, pending));
      }
      continue;
    }
    executePrintLine(line.trim(), output, null, pending);
  }
  return output;
}

function parseRange(source) {
  const values = source.split(",").map((value) => value.trim()).filter(Boolean);
  if (values.length < 1 || values.length > 3) throw new Error("range에는 숫자 1개부터 3개까지 넣을 수 있습니다.");
  const numbers = values.map((value) => {
    if (!/^-?\d+$/.test(value)) throw new Error("range에는 숫자만 넣어 주세요.");
    return Number(value);
  });
  if (numbers.length === 1) return [0, numbers[0], 1];
  if (numbers.length === 2) return [numbers[0], numbers[1], 1];
  return numbers;
}

function executePrintLine(line, output, iValue, pending) {
  const match = line.match(/^print\s*\(\s*"([^"])"\s*,\s*(.+)\)\s*$/);
  if (!match) throw new Error('print("✦", 숫자) 형식이 필요합니다.');
  const char = match[1];
  const count = evaluateNumberExpression(match[2], iValue);
  if (!Number.isInteger(count) || count < 0 || count > 20) throw new Error("출력 개수는 0부터 20까지 가능합니다.");
  const text = char.repeat(count);
  if (char === " ") {
    pending.prefix += text;
  } else {
    output.push(`${pending.prefix}${text}`);
    pending.prefix = "";
  }
}

function evaluateNumberExpression(source, iValue) {
  if (!/^[\di+\-*\s()]+$/.test(source)) throw new Error("숫자식에는 i, 숫자, +, -, *만 사용할 수 있습니다.");
  const tokens = source.match(/\d+|i|[()+\-*]/g) || [];
  let index = 0;
  function parseAdd() {
    let value = parseMul();
    while (tokens[index] === "+" || tokens[index] === "-") {
      const op = tokens[index];
      index += 1;
      const right = parseMul();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  function parseMul() {
    let value = parseUnary();
    while (tokens[index] === "*") {
      index += 1;
      value *= parseUnary();
    }
    return value;
  }
  function parseUnary() {
    if (tokens[index] === "-") {
      index += 1;
      return -parseUnary();
    }
    return parseAtom();
  }
  function parseAtom() {
    const token = tokens[index];
    if (token === "(") {
      index += 1;
      const value = parseAdd();
      if (tokens[index] !== ")") throw new Error("숫자식의 괄호를 확인하세요.");
      index += 1;
      return value;
    }
    if (token === "i") {
      if (iValue === null) throw new Error("i는 반복문 안에서만 사용할 수 있습니다.");
      index += 1;
      return iValue;
    }
    if (/^\d+$/.test(token || "")) {
      index += 1;
      return Number(token);
    }
    throw new Error("숫자식을 확인하세요.");
  }
  const result = parseAdd();
  if (index !== tokens.length) throw new Error("숫자식을 확인하세요.");
  return result;
}

function countCodeLines(source) {
  return source.split(/\r?\n/).filter((line) => line.trim() && !line.trim().startsWith("#")).length;
}

async function executeCode(source = codeInput.value) {
  if (isRunning) return;
  isRunning = true;
  toggleRunning(true);
  try {
    const message =
      currentMode === "pipe"
        ? await runPipe(source)
        : currentMode === "learn"
          ? await runLearn(source)
          : await runStamp(source);
    setStatus(message, "success");
    if (currentMode === "learn") {
      scheduleLearnAdvance();
    } else {
      showSuccess(message);
    }
  } catch (error) {
    setStatus(error.message, "error");
  } finally {
    render();
    toggleRunning(false);
    isRunning = false;
  }
}

function toggleRunning(disabled) {
  [runCode, answerButton, prevLevel, nextLevel].forEach((button) => {
    button.disabled = disabled;
  });
}

function scheduleLearnAdvance() {
  if (learnAdvanceTimer) clearTimeout(learnAdvanceTimer);
  const nextLevel = currentLevel + 1;
  const hasNextLevel = nextLevel < LEVELS.learn.length;
  learnAdvanceTimer = setTimeout(() => {
    learnAdvanceTimer = null;
    if (currentMode !== "learn" || isRunning) return;
    if (hasNextLevel) {
      loadLevel(nextLevel);
    } else {
      setStatus("파이썬 첫걸음 10단계를 모두 완료했습니다.", "success");
    }
  }, 1600);
}

function render() {
  if (currentMode === "pipe") renderPipe();
  if (currentMode === "learn") renderLearn();
  if (currentMode === "stamp") renderStamp();
}

function renderPipe() {
  const levelData = current();
  const walls = wallSet(levelData);
  boardEl.className = "board pipe-board";
  boardEl.style.setProperty("--size", levelData.size);
  boardEl.innerHTML = "";
  for (let row = 0; row < levelData.size; row += 1) {
    for (let col = 0; col < levelData.size; col += 1) {
      const key = keyOf(row, col);
      const tile = document.createElement("div");
      tile.className = "tile";
      if (walls.has(key)) tile.classList.add("wall");
      if (trail.has(key)) {
        const pipe = document.createElement("div");
        pipe.className = `pipe ${pipeClass(key)}`;
        tile.append(pipe);
      }
      const label = pipeLabel(row, col);
      if (label) tile.append(label);
      boardEl.append(tile);
    }
  }
  const actor = document.createElement("span");
  actor.className = "board-actor";
  actor.textContent = "🐰";
  const style = typeof getComputedStyle === "function" ? getComputedStyle(boardEl) : { paddingLeft: "10", gap: "8" };
  const pad = parseFloat(style.paddingLeft) || 0;
  const gap = parseFloat(style.gap) || 0;
  const boardWidth = boardEl.clientWidth || 620;
  const cell = (boardWidth - pad * 2 - gap * (levelData.size - 1)) / levelData.size;
  actor.style.width = `${cell}px`;
  actor.style.height = `${cell}px`;
  actor.style.left = `${pad}px`;
  actor.style.top = `${pad}px`;
  actor.style.setProperty("--from-x", `${previousCursor.col * (cell + gap)}px`);
  actor.style.setProperty("--from-y", `${previousCursor.row * (cell + gap)}px`);
  actor.style.setProperty("--actor-x", `${cursor.col * (cell + gap)}px`);
  actor.style.setProperty("--actor-y", `${cursor.row * (cell + gap)}px`);
  boardEl.append(actor);
}

function pipeLabel(row, col) {
  const levelData = current();
  const label = document.createElement("span");
  label.className = "tile-label";
  if (levelData.start[0] === row && levelData.start[1] === col) {
    label.textContent = "출발";
    label.classList.add("start-label");
    return label;
  }
  if (levelData.goal[0] === row && levelData.goal[1] === col) {
    label.textContent = "도착";
    label.classList.add("goal-label");
    return label;
  }
  const bonus = levelData.bonuses.find((item) => item.row === row && item.col === col);
  if (bonus) {
    label.textContent = bonus.label;
    label.classList.add("food-label", bonus.label === "사과" ? "apple-label" : "carrot-label");
    return label;
  }
  return null;
}

function renderLearn() {
  const levelData = current();
  codeSummary.innerHTML = `
    <strong>현재 할 일</strong>
    <span>${escapeHtml(levelData.summary || levelData.task)}</span>
  `;
  consoleOutput.innerHTML = `
    <strong>콘솔 결과</strong>
    <pre>${learnState.ran ? (learnState.output.length ? escapeHtml(learnState.output.join("\n")) : "(출력 없음)") : "아직 실행 결과가 없습니다."}</pre>
    ${learnState.feedback ? `<span class="console-feedback ${learnState.feedbackType}">${escapeHtml(learnState.feedback)}</span>` : ""}
  `;
  boardEl.className = "board learn-board";
  boardEl.innerHTML = `
    <article class="learn-card">
      <header class="learn-header">
        <div class="learn-badge">${escapeHtml(levelData.badge)}</div>
        <h2>${escapeHtml(levelData.name)}</h2>
      </header>
      <p class="learn-goal">${escapeHtml(levelData.goal)}</p>
      <p>${escapeHtml(levelData.explanation)}</p>
      <pre class="learn-code">${escapeHtml(levelData.example)}</pre>
      <div class="learn-task">
        <strong>해야 할 일</strong>
        <span>${escapeHtml(levelData.task)}</span>
      </div>
    </article>
  `;
}

function renderStamp() {
  boardEl.className = "board stamp-board";
  boardEl.innerHTML = `
    <div class="stamp-layout">
      <div>
        <div class="stamp-title">목표</div>
        ${lineGrid(current().target, -1)}
      </div>
      <div>
        <div class="stamp-title">내 출력</div>
        ${lineGrid(stampState.lines, stampState.active)}
      </div>
      <div class="stamp-active">${current().name} · ${current().guide}</div>
    </div>
  `;
}

function lineGrid(lines, activeIndex) {
  const rows = lines.length ? lines : [""];
  const cols = Math.max(1, ...rows.map((line) => [...line].length));
  return `<div class="line-grid" style="--cols:${cols}">${rows
    .map((line, index) => `<div class="print-line ${index === activeIndex ? "active" : ""}">${stampCells(line, cols)}</div>`)
    .join("")}</div>`;
}

function stampCells(line, cols) {
  const chars = [...line.padEnd(cols, " ")];
  return chars
    .map((char) => `<span class="print-cell ${char === " " ? "blank" : ""}">${char === " " ? "&nbsp;" : escapeHtml(char)}</span>`)
    .join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function connectedNeighbors(cellKey) {
  const cell = fromKey(cellKey);
  const links = new Set();
  for (const [name, dir] of Object.entries(DIRS)) {
    if (trail.has(keyOf(cell.row + dir.row, cell.col + dir.col))) links.add(name);
  }
  return links;
}

function pipeClass(cellKey) {
  const links = connectedNeighbors(cellKey);
  if (links.size === 0) return "end right";
  if (links.size === 1) return `end ${[...links][0]}`;
  if (links.size === 4) return "cross";
  if (links.size === 3) {
    const missing = Object.keys(DIRS).find((dir) => !links.has(dir));
    return `tee missing-${missing}`;
  }
  if (links.has("left") && links.has("right")) return "horizontal";
  if (links.has("up") && links.has("down")) return "vertical";
  if (links.has("up") && links.has("right")) return "corner up-right";
  if (links.has("up") && links.has("left")) return "corner up-left";
  if (links.has("down") && links.has("right")) return "corner down-right";
  return "corner down-left";
}

function insertCommand(command) {
  saveHistory();
  let value = command.insert || (command.counted ? `${command.value}(${selectedCount})` : `${command.value}()`);
  if (command.value === "print_star") value = `print("${DRAW}", ${selectedCount})`;
  if (command.value === "print_space") value = `print(" ", ${selectedCount})`;
  if (command.value === "for_grow") value = `for i in range(${selectedCount}):\n  print("${DRAW}", i + 1)`;
  const start = codeInput.selectionStart;
  const end = codeInput.selectionEnd;
  const before = codeInput.value.slice(0, start);
  const after = codeInput.value.slice(end);
  if (command.value === "else") {
    const trimmedBefore = before.replace(/\s+$/, "");
    value = trimmedBefore.endsWith(":") ? "\nelse:" : ":\nelse:";
  }
  const prefix = !command.inline && before && !before.endsWith("\n") ? "\n" : "";
  const suffix = !command.inline && after && !value.endsWith("\n") ? "\n" : "";
  isProgrammaticChange = true;
  codeInput.value = `${before}${prefix}${value}${suffix}${after}`;
  isProgrammaticChange = false;
  const cursorPosition = before.length + prefix.length + value.length;
  codeInput.focus();
  codeInput.setSelectionRange(cursorPosition, cursorPosition);
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => selectMode(button.dataset.mode));
});

document.querySelectorAll("[data-count]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedCount = Number(button.dataset.count);
    syncCountButtons();
  });
});

function syncCountButtons() {
  const max = 9;
  if (selectedCount > max) selectedCount = max;
  document.querySelectorAll("[data-count]").forEach((button) => {
    const value = Number(button.dataset.count);
    button.disabled = value > max;
    button.classList.toggle("selected", value === selectedCount);
  });
}

runCode.addEventListener("click", () => executeCode());
hintButton.addEventListener("click", () => setStatus(current().hint, "idle"));
answerButton.addEventListener("click", () => {
  const ok = typeof window === "undefined" || window.confirm("정말 답을 확인하시겠습니까?");
  if (!ok) return;
  setCode(current().answer);
  executeCode();
});
undoButton.addEventListener("click", () => {
  if (history.length === 0) {
    setStatus("되돌릴 코드가 없습니다.", "idle");
    return;
  }
  setCode(history.pop(), false);
});
resetCode.addEventListener("click", () => loadLevel(currentLevel));
prevLevel.addEventListener("click", () => loadLevel(currentLevel - 1));
nextLevel.addEventListener("click", () => loadLevel(currentLevel + 1));
introHome.addEventListener("click", goHome);
startGame.addEventListener("click", startSelectedGame);
backHome.addEventListener("click", goHome);
successClose.addEventListener("click", () => {
  successOverlay.classList.add("hidden");
  loadLevel(currentLevel + 1);
});
codeInput.addEventListener("beforeinput", () => {
  if (!isProgrammaticChange) saveHistory();
});
codeInput.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") executeCode();
});
