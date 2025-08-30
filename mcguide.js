document.addEventListener('DOMContentLoaded', function() {
  const tabBedrock = document.getElementById('tab-bedrock');
  const tabJava = document.getElementById('tab-java');
  const contentBedrock = document.getElementById('content-bedrock');
  const contentJava = document.getElementById('content-java');

  tabBedrock.addEventListener('click', function() {
    tabBedrock.classList.add('active');
    tabJava.classList.remove('active');
    contentBedrock.classList.add('active');
    contentJava.classList.remove('active');
  });

  tabJava.addEventListener('click', function() {
    tabJava.classList.add('active');
    tabBedrock.classList.remove('active');
    contentJava.classList.add('active');
    contentBedrock.classList.remove('active');
  });
});
