import {test,expect} from '@playwright/test'
import {Wrapper} from '../utility/wrapperclass'
import credentials from "../Data/texiladata.json"
 export class viewCandidate extends Wrapper{
    
   async viewCandidate()
    {
         await this.page.waitForLoadState('domcontentloaded')
        await this.page.locator('//tr[contains(., "Harini")]//button[contains(@class, "fa-bars")]').click() 
        await this.page.locator('//a[text()=" View"]').first().click()
        const candidateNameElement = this.page.locator('//div[contains(@class,"form-element")][label[text()="Candidate Name"]]')
        await expect(candidateNameElement).toContainText('credential1[0].CandidateName');
        const mobile1Element = this.page.locator('//div[contains(@class,"form-element")][label[text()="Mobile 1"]]');
        await expect(mobile1Element).toContainText('credential1[0].Mobile1');
        const emailElement = this.page.locator('//div[contains(@class,"form-element")][label[text()="Email"]]');
        await expect(emailElement).toContainText('credential1[0].Email');
        const candidateStatusElement = this.page.locator('(//div[contains(@class,"form-element")][label[text()="Candidate Status"]])[1]');
        await expect(candidateStatusElement).toContainText('credential1[0].CandidateStatus');
        const candidateSourceElement = this.page.locator('//div[contains(@class,"form-element")][label[text()="Candidate Source"]]');
        await expect(candidateSourceElement).toContainText('credential1[0].CandidateSource');
        
        

    }
}