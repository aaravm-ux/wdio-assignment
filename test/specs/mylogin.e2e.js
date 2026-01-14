import { expect as chaiExpect } from 'chai';

describe('Login Flow', () => {
    
    it('should login successfully with valid credentials', async () => {
        await browser.url('https://practicetestautomation.com/practice-test-login/');

        const usernameInput = await $('#username');
        const passwordInput = await $('#password');
        const submitButton = await $('#submit');

        await usernameInput.setValue('student');
        await passwordInput.setValue('Password123');
        await submitButton.click();

        await expect(browser).toHaveUrl(expect.stringContaining('logged-in-successfully'));

        const successHeader = await $('.post-title');
        const headerText = await successHeader.getText();

        chaiExpect(headerText).to.equal('Logged In Successfully');
    });
});