{
  // CHECK FOR MODAL & CLICK SEND BTN
  async function clickModalSendButton() {
    function hitSendButton() {
      const modalRoot = document.querySelector('#interop-outlet').shadowRoot;

      const sendButton = [...modalRoot.querySelectorAll('button')].find(
        button => button.ariaLabel?.startsWith('Send')
      );

      if (!sendButton) {
        console.log('Send button not ready');
        return;
      }
      sendButton.click();
    }
    setTimeout(hitSendButton, 1500);
  }

  function delayedLoop(myArray) {
    return new Promise((resolve, reject) => {
      let index = 0;

      function loop() {
        if (index >= myArray.length) {
          resolve();
          return;
        }
        myArray[index].click();
        setTimeout(clickModalSendButton, 1000);
        index++;

        setTimeout(loop, 3500);
      }

      loop();
    });
  }

  async function connectLoop() {
    // get invite buttons
    const connectLinks = [...document.querySelectorAll('a[aria-label^="Invite "][aria-label$=" to connect"]')];

    await delayedLoop(connectLinks);
    // loadNextPage();
  }

  function loadNextPage() {
    const nextButton = document.querySelector(
      'button[data-testid="pagination-controls-next-button-visible"]'
    );

    if (!nextButton) {
      console.log('No next-page button found');
      return;
    }

    nextButton.click();
    setTimeout(loadNextPage, 3333);
  }

  connectLoop();
  // https://www.linkedin.com/search/results/people/?heroEntityKey=urn%3Ali%3Aautocomplete%3A-2109737947&keywords=technical%20recruiter&origin=SWITCH_SEARCH_VERTICAL&page=2&position=0&searchId=e22e6326-75dd-4648-8865-9aed50d54c53&sid=ccL
}
