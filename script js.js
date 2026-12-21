
var P = [
    {
      id: "smart-water",
      t: "Smart Water Management System",
      s: "Monitoring and controlling water use to cut waste.",
      tags: ["Sensors", "Automation", "Water conservation"],
      over: "A system designed to track how water is stored and used, and to reduce losses from overflow, leaks and over-use.",
      prob: "Water is often wasted because tanks overflow, leaks go unnoticed and usage is not measured.",
      steps: [
        ["Measure", "Sense water level and flow."],
        ["Decide", "Compare readings with set limits."],
        ["Act", "Control supply and alert the user."]
      ],
      role: "Describe your part here: design, logic, circuit or presentation.",
      learn: [
        "How measurement and control work together",
        "Why water conservation matters",
        "Turning a real-world problem into a working system"
      ]
    },
    {
      id: "rain-wiper",
      t: "Automatic Rain-Sensing Bus Wiper",
      s: "A wiper that switches on by itself when it rains.",
      tags: ["Rain sensor", "Automation", "Vehicle safety"],
      over: "A bus wiper that detects rain and starts moving automatically.",
      prob: "Manual wiper operation can distract drivers during sudden rain.",
      steps: [
        ["Detect", "A rain sensor detects water."],
        ["Process", "A controller reads the signal."],
        ["Respond", "A motor drives the wiper."]
      ],
      role: "Describe your contribution to the circuit, code or testing.",
      learn: [
        "How sensors and motors work",
        "How automation improves safety",
        "Testing a design"
      ]
    },
    {
      id: "carbon",
      t: "Carbon Footprint Calculation",
      s: "Estimating the CO2 produced by everyday activities.",
      tags: ["C programming", "Sustainability", "Emission factors"],
      over: "A calculation that converts electricity, travel and fuel usage into estimated carbon emissions.",
      prob: "Emissions are difficult to understand without measurable values.",
      steps: [
        ["Collect", "Take electricity, distance and fuel inputs."],
        ["Calculate", "Multiply inputs by emission factors."],
        ["Report", "Display total carbon emissions."]
      ],
      role: "Describe your contribution to the calculation or program.",
      learn: [
        "Understanding emission factors",
        "Why sustainability matters",
        "Writing step-by-step calculations"
      ]
    },
    {
      id: "reactor",
      t: "Chemical Reactor Performance Simulation System",
      s: "Simulating how a reactor behaves as conditions change.",
      tags: ["MATLAB", "Reaction engineering", "Simulation"],
      over: "A simulation that predicts reactor performance as operating conditions change.",
      prob: "Testing every condition on a real reactor can be costly and slow.",
      steps: [
        ["Model", "Write reaction rate and balance equations."],
        ["Simulate", "Solve equations using MATLAB."],
        ["Analyse", "Study results and compare conditions."]
      ],
      role: "Describe your contribution to modelling or analysis.",
      learn: [
        "Understanding reactor design equations",
        "Using MATLAB",
        "Reading simulation results"
      ]
    }
  ];
  
  var app = document.getElementById("app");
  
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      }[c];
    });
  }
  
  function li(a) {
    return a.map(function(x) {
      return "<li>" + esc(x) + "</li>";
    }).join("");
  }
  
  function home() {
    app.innerHTML =
      '<h1>R Suravika Jeshi</h1>' +
      '<p class="sub sans">B.Tech Chemical Engineering student, KPR Institute of Engineering and Technology</p>' +
      '<p class="contact sans">Coimbatore | ' +
      '<a href="mailto:suravikajeshi@gmail.com">Email</a></p>' +
  
      '<h2>About me</h2>' +
      '<p>I am a motivated chemical engineering student interested in learning new technologies, building practical skills and solving real-world problems.</p>' +
  
      '<h2>Projects</h2>' +
      '<p class="sub">Select a project to explore.</p>' +
      '<div class="flow">' +
      P.map(function(p) {
        return '<a class="proj" href="#' + p.id + '">' +
          '<b>' + esc(p.t) + '</b>' +
          '<span>' + esc(p.s) + '</span></a>';
      }).join("") +
      '</div>' +
  
      '<h2>Education</h2>' +
      '<ul>' +
      '<li>B.Tech Chemical Engineering - KPR Institute of Engineering and Technology</li>' +
      '<li>Higher Secondary - CBSE, 2026</li>' +
      '<li>SSLC - CBSE, 2024</li>' +
      '</ul>' +
  
      '<h2>Skills</h2>' +
      '<ul class="tags">' +
      '<li>C Programming</li>' +
      '<li>Microsoft PowerPoint</li>' +
      '<li>MATLAB</li>' +
      '<li>Teamwork</li>' +
      '<li>Time management</li>' +
      '</ul>' +
  
      '<h2>Achievements</h2>' +
      '<ul>' +
      '<li>Completed MATLAB Onramp</li>' +
      '<li>Completed Onramp Statics</li>' +
      '<li>AWS Training</li>' +
      '<li>Team Winner - Anna University Zone 9 Table Tennis Tournament</li>' +
      '</ul>' +
  
      '<footer>Career objective: To gain practical experience and contribute to innovative, sustainable engineering solutions.</footer>';
  }
  
  function detail(i) {
    var p = P[i];
    var n = P[(i + 1) % P.length];
    var v = P[(i + P.length - 1) % P.length];
  
    app.innerHTML =
      '<a class="back" href="#home">Back to all projects</a>' +
      '<h1>' + esc(p.t) + '</h1>' +
      '<p class="sub sans">' + esc(p.s) + '</p>' +
      '<ul class="tags">' + li(p.tags) + '</ul>' +
  
      '<h3>Overview</h3><p>' + esc(p.over) + '</p>' +
      '<h3>The problem</h3><p>' + esc(p.prob) + '</p>' +
      '<h3>How it works</h3>' +
  
      p.steps.map(function(s) {
        return '<div class="step"><b>' +
          esc(s[0]) + '</b><br>' +
          esc(s[1]) + '</div>';
      }).join("") +
  
      '<h3>My role</h3><p>' + esc(p.role) + '</p>' +
      '<h3>What I learned</h3><ul>' + li(p.learn) + '</ul>' +
  
      '<div class="pn">' +
      '<a href="#' + v.id + '">Previous: ' + esc(v.t) + '</a>' +
      '<a href="#' + n.id + '">Next: ' + esc(n.t) + '</a>' +
      '</div>';
  }
  
  function route() {
    var h = location.hash.replace("#", "");
    var i = P.findIndex(function(p) {
      return p.id === h;
    });
  
    if (i < 0) {
      home();
    } else {
      detail(i);
    }
  
    window.scrollTo(0, 0);
  }
  
  window.addEventListener("hashchange", route);
  route();
  