# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: OrangeHRM_landingPage.spec.js >> OrangeHRM Website - Smoke & UI Tests >> validate page has no console errors on load
- Location: tests\OrangeHRM_landingPage.spec.js:82:5

# Error details

```
Error: Console errors found: Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 ()

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 39
Received array:  ["Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", "Failed to load resource: the server responded with a status of 429 ()", …]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - region [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e5]:
        - img "logo" [ref=e7]
        - link "Cookiebot by Usercentrics - opens in a new window" [ref=e8] [cursor=pointer]:
          - /url: https://www.cookiebot.com/en/what-is-behind-powered-by-cookiebot/?utm_source=banner_cb&utm_medium=referral&utm_content=v2
      - tabpanel "Consent" [ref=e36]:
        - generic [ref=e38]:
          - heading "This website uses cookies" [level=2] [ref=e39]
          - paragraph [ref=e41]:
            - text: We use cookies to improve your browsing experience. By continuing to use this website, you agree to our use of cookies in accordance with our
            - link "Privacy Policy" [ref=e42] [cursor=pointer]:
              - /url: https://www.orangehrm.com/policies/orangehrm-privacy-policy
            - text: .
        - generic [ref=e43]:
          - group "Consent Selection" [ref=e49]:
            - generic [ref=e51]:
              - generic [ref=e52]:
                - strong [ref=e54]: Necessary
                - generic [ref=e55]:
                  - checkbox "Necessary" [checked] [disabled]
              - generic [ref=e56]:
                - strong [ref=e58] [cursor=pointer]: Preferences
                - switch "Preferences" [ref=e60] [cursor=pointer]
              - generic [ref=e61]:
                - strong [ref=e63] [cursor=pointer]: Statistics
                - switch "Statistics" [ref=e65] [cursor=pointer]
              - generic [ref=e66]:
                - strong [ref=e68] [cursor=pointer]: Marketing
                - switch "Marketing" [ref=e70] [cursor=pointer]
          - link "Show details" [ref=e72] [cursor=pointer]:
            - /url: "#"
      - generic [ref=e76]:
        - button "Allow all" [ref=e77] [cursor=pointer]
        - button "Allow selection" [ref=e78] [cursor=pointer]
        - button "Deny" [ref=e79] [cursor=pointer]
      - button "Close banner" [ref=e80] [cursor=pointer]
  - generic [ref=e83]:
    - generic [ref=e84]:
      - text: "Going to HR Florida 2026? We'll Be There at Booth #705! -"
      - link "Meet Us There" [ref=e85] [cursor=pointer]:
        - /url: https://orangehrm.com/resources/events
    - button "×" [ref=e87] [cursor=pointer]
  - navigation [ref=e88]:
    - generic [ref=e89]:
      - link [ref=e90] [cursor=pointer]:
        - /url: /
        - img "OrangeHRM Logo" [ref=e91]
      - generic [ref=e92]:
        - list [ref=e93]:
          - listitem
          - listitem [ref=e94]:
            - link "Solutions" [ref=e95] [cursor=pointer]:
              - /url: /#
          - listitem [ref=e96]:
            - link "Why OrangeHRM" [ref=e97] [cursor=pointer]:
              - /url: /#
          - listitem [ref=e98]:
            - link "Resources" [ref=e99] [cursor=pointer]:
              - /url: /#
          - listitem [ref=e100]:
            - link "Company" [ref=e101] [cursor=pointer]:
              - /url: /#
          - listitem [ref=e102]:
            - link "Pricing" [ref=e103] [cursor=pointer]:
              - /url: /pricing
        - text:            
        - list [ref=e104]:
          - listitem [ref=e105]:
            - button "Language" [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: 
              - generic [ref=e109]: Global
              - generic [ref=e110]: 
            - text:   
          - listitem [ref=e111]:
            - link [ref=e112] [cursor=pointer]:
              - /url: /book-a-free-demo
              - button "Book a Free Demo" [ref=e113]
          - listitem [ref=e114]:
            - link [ref=e115] [cursor=pointer]:
              - /url: /contact-sales
              - button "Contact Sales" [ref=e116]
  - main [ref=e117]:
    - generic [ref=e119]:
      - generic [ref=e121]:
        - generic [ref=e124]:
          - heading "Streamline All Your HR Needs on One Intuitive Platform" [level=1] [ref=e126]
          - paragraph [ref=e128]: OrangeHRM is a flexible, all in one HR software that helps businesses of all sizes manage their people, streamline HR processes, and drive growth. From employee management to recruitment and onboarding, performance management and leave management, our HRMS platform makes it easier to keep your workforce productive and engaged.
          - generic [ref=e131]:
            - group [ref=e132]:
              - textbox "Your email address" [ref=e135]
            - button "Start Your 30 Day Free Trial" [ref=e137] [cursor=pointer]
        - generic [ref=e140]:
          - img "badges" [ref=e142]
          - generic [ref=e143]:
            - img "badges" [ref=e145]
            - img "badges" [ref=e147]
            - img "badges" [ref=e149]
            - img "badges" [ref=e151]
          - img "badges" [ref=e153]
      - img "OHRM main slider img" [ref=e158]
      - generic [ref=e160]:
        - heading "Join Over 5 Million Users Who Trust OrangeHRM as Their Trusted HR Software Partner" [level=5] [ref=e164]
        - generic [ref=e171]:
          - img "ADRA Logo" [ref=e176]
          - img "CFI logo" [ref=e181]
          - img "Colten Care Logo" [ref=e186]
          - img "Dnata logo" [ref=e191]
          - img "DyStar" [ref=e196]
          - img "Hawkeye Logo" [ref=e201]
          - img "Helen Hayes Logo" [ref=e206]
          - img "Puma Logo" [ref=e211]
          - img "rewe fat east" [ref=e216]
          - img "Toyota Logo" [ref=e221]
          - img "Rutgers University Emblem" [ref=e226]
          - img "Sandals" [ref=e231]
          - img "Food for the Hungry" [ref=e236]
          - img "stanley black" [ref=e241]
          - img "Projects Abroad" [ref=e246]
          - img "Chelton" [ref=e251]
          - img "GALfoundation" [ref=e256]
          - img "TCL" [ref=e261]
          - img "toluna logo" [ref=e266]
          - img "ADRA Logo" [ref=e271]
          - img "CFI logo" [ref=e276]
          - img "Colten Care Logo" [ref=e281]
          - img "Dnata logo" [ref=e286]
          - img "DyStar" [ref=e291]
          - img "Hawkeye Logo" [ref=e296]
          - img "Helen Hayes Logo" [ref=e301]
          - img "Puma Logo" [ref=e306]
          - img "rewe fat east" [ref=e311]
          - img "Toyota Logo" [ref=e316]
          - img "Rutgers University Emblem" [ref=e321]
          - img "Sandals" [ref=e326]
          - img "Food for the Hungry" [ref=e331]
          - img "stanley black" [ref=e336]
          - img "Projects Abroad" [ref=e341]
          - img "Chelton" [ref=e346]
          - img "GALfoundation" [ref=e351]
          - img "TCL" [ref=e356]
          - img "toluna logo" [ref=e361]
          - img "ADRA Logo" [ref=e366]
      - generic [ref=e367]:
        - heading "Consolidate Your HR Processes into One Smart Platform" [level=2] [ref=e372]
        - generic [ref=e377]:
          - generic [ref=e379]:
            - heading "People Management" [level=3] [ref=e381]
            - paragraph [ref=e383]: Managing the daily demands of HR, from resolving immediate challenges to overseeing extensive paperwork, can be significant. By implementing a strong people management strategy backed by HR software to automate your processes, you can equip your team with the necessary resources to thrive.
            - list [ref=e385]:
              - link [ref=e386] [cursor=pointer]:
                - /url: /solutions/people-management/hr-administration
                - listitem [ref=e387]: HR Administration
              - separator [ref=e388]
              - link [ref=e389] [cursor=pointer]:
                - /url: /solutions/people-management/employee-management
                - listitem [ref=e390]: Employee Management
              - separator [ref=e391]
              - link [ref=e392] [cursor=pointer]:
                - /url: /solutions/people-management/reporting-and-analytics
                - listitem [ref=e393]: Reporting and Analytics
              - separator [ref=e394]
              - link [ref=e395] [cursor=pointer]:
                - /url: /solutions/people-management/orangehrm-mobile-app
                - listitem [ref=e396]: Mobile App
          - button [ref=e398] [cursor=pointer]:
            - img "HR Administration" [ref=e399]
        - generic [ref=e404]:
          - generic [ref=e406]:
            - heading "Talent Management" [level=3] [ref=e408]
            - paragraph [ref=e410]: A thriving company culture depends on a recruitment team that ensures every hire aligns with its values and vision. Beyond creating a positive candidate experience, they require a comprehensive HRMS that integrates a robust applicant tracking system and an automated, world-class onboarding experience to ensure your new employees are ready before they even step through the door.
            - list [ref=e412]:
              - link [ref=e413] [cursor=pointer]:
                - /url: /solutions/talent-management/recruitment
                - listitem [ref=e414]: Recruitment
              - separator [ref=e415]
              - link [ref=e416] [cursor=pointer]:
                - /url: /solutions/talent-management/onboarding
                - listitem [ref=e417]: Onboarding
              - separator [ref=e418]
              - link [ref=e419] [cursor=pointer]:
                - /url: /solutions/talent-management/request-desk
                - listitem [ref=e420]: Request Desk
          - button [ref=e422] [cursor=pointer]:
            - img "Recruitment" [ref=e423]
        - generic [ref=e428]:
          - generic [ref=e430]:
            - heading "Compensation" [level=3] [ref=e432]
            - paragraph [ref=e434]: Eliminate the complexity of manually managing leave management, time and attendance tracking, and employee scheduling. With OrangeHRM's HRMS platform, you can automate these processes, reduce manual errors, and keep data flowing seamlessly across HR. This lets you focus on strategic HR initiatives and building a more productive workplace, instead of getting bogged down by administrative tasks.
            - list [ref=e436]:
              - link [ref=e437] [cursor=pointer]:
                - /url: /solutions/compensation/leave-management
                - listitem [ref=e438]: Leave Management
              - separator [ref=e439]
              - link [ref=e440] [cursor=pointer]:
                - /url: /solutions/compensation/time-and-attendance
                - listitem [ref=e441]: Time and Attendance
              - separator [ref=e442]
              - link [ref=e443] [cursor=pointer]:
                - /url: /solutions/compensation/roster
                - listitem [ref=e444]: Roster
          - button [ref=e446] [cursor=pointer]:
            - img "Clock in Clock Out" [ref=e447]
        - generic [ref=e452]:
          - generic [ref=e454]:
            - heading "Culture" [level=3] [ref=e456]
            - paragraph [ref=e458]: Your commitment to developing your people fosters a thriving company culture where employees feel valued and more engaged. By leveraging HR software to actively manage performance, support career development, and provide effective training, you empower your team to grow, enabling you to recognize challenges and celebrate successes.
            - list [ref=e460]:
              - link [ref=e461] [cursor=pointer]:
                - /url: /solutions/culture/performance-management
                - listitem [ref=e462]: Performance Management
              - separator [ref=e463]
              - link [ref=e464] [cursor=pointer]:
                - /url: /solutions/culture/career-development
                - listitem [ref=e465]: Career Development
              - separator [ref=e466]
              - link [ref=e467] [cursor=pointer]:
                - /url: /solutions/culture/training
                - listitem [ref=e468]: Training
              - separator [ref=e469]
              - link [ref=e470] [cursor=pointer]:
                - /url: /solutions/culture/surveys
                - listitem [ref=e471]: Surveys
              - separator [ref=e472]
              - link [ref=e473] [cursor=pointer]:
                - /url: /solutions/culture/employee-voice
                - listitem [ref=e474]: Employee Voice
              - separator [ref=e475]
              - link [ref=e476] [cursor=pointer]:
                - /url: /solutions/culture/discipline
                - listitem [ref=e477]: Discipline
          - button [ref=e479] [cursor=pointer]:
            - img "Career Development" [ref=e480]
    - generic [ref=e481]:
      - heading "White Glove Implementation and Exceptional Support" [level=2] [ref=e486]
      - generic [ref=e488]:
        - generic [ref=e490]:
          - img "hosting icon" [ref=e492]
          - heading "Flexible hosting options to suit your needs!" [level=5] [ref=e494]
          - link "Learn More" [ref=e496] [cursor=pointer]:
            - /url: /why-orangehrm/on-premise-hosting
        - generic [ref=e498]:
          - img "support icon" [ref=e500]
          - heading "Ongoing support wherever you are located!" [level=5] [ref=e502]
          - link "Learn More" [ref=e504] [cursor=pointer]:
            - /url: /company/contact-us
    - generic [ref=e509]:
      - heading "Connect OrangeHRM to Your Existing Tech Stack" [level=2] [ref=e511]
      - generic [ref=e512]:
        - paragraph [ref=e513]: Let OrangeHRM serve as the hub of your HR technology ecosystem. Connect your existing tech stack to OrangeHRM to streamline processes, improve accuracy, and scale rapidly.
        - link "Explore Connectors" [ref=e515] [cursor=pointer]:
          - /url: /solutions/connectors
    - generic [ref=e519]:
      - heading "What Our Clients Say" [level=2] [ref=e523]
      - generic [ref=e527]:
        - generic [ref=e530]:
          - img "Maria Glezos" [ref=e532]
          - paragraph [ref=e534]: OrangeHRM is a project we're taking very seriously as it's a very exciting and important change for us to move to this system. I can see that OrangeHRM takes their work in transitioning clients as seriously as we are taking in making the transition to your application. As mentioned, we'd considered ADP and a few other applications in an evaluation process and thanks to your good work and patience and in the apparent friendly user interface and customizeability of your system, the decision became very easy to make the change.
          - heading "Maria Glezos" [level=5] [ref=e535]
          - text: Director of HR, Benefits & Administration
        - generic [ref=e538]:
          - img "S. Callan" [ref=e540]
          - paragraph [ref=e542]: OrangeHRM has provided our small non-profit with the ability to seamlessly onboard, train and maintain employee information in our field, without using multiple spreadsheets. This customizable system is easy to learn and utilize, and the customer service team far surpasses others software systems currently used. OrangeHRM is highly recommended by Affinity.
          - heading "Stephanie Callan" [level=5] [ref=e543]
          - text: Director of Administration
        - generic [ref=e546]:
          - img "GuillermoCogorno" [ref=e548]
          - paragraph [ref=e550]: We chose OrangeHRM due to the flexibility they offer, especially within our industry. OrangeHRM offers a flexible solution, and people. They understood what challenges we faced, and offered a solution that could fit with our organization, and not the other way round, which many other suppliers do. OrangeHRM has made it easy for us to choose what modules we felt were needed at specific times. We are really excited to watch how we progress even more, and see what the future holds.
          - heading "Guillermo Cogorno" [level=5] [ref=e551]
          - text: HR Director
        - generic [ref=e554]:
          - img "Dawn Lambert" [ref=e556]
          - paragraph [ref=e558]: There has been a significant improvement in our ability to track important information regarding leave ever since we started using this system in 2022. I have found the system to be user friendly both as an Administrator and end user. It gives our team a sense of ownership in the management of their leave and personal details as they can track leave and update their personal details.
          - heading "Dawn Lambert" [level=5] [ref=e559]
          - text: Human Resource and Training Manager
        - generic [ref=e562]:
          - img "ORange" [ref=e564]
          - paragraph [ref=e566]: OrangeHRM has everything a HR department needs to function to its fullest potential in just one system. Representatives of OrangeHRM are willing to spend time, build things up and provide demonstrations before commitment, which were amazing and very informative. My experience with OrangeHRM is certainly positive and beneficial for my work!
          - heading "Andreas Tziarras" [level=5] [ref=e567]
          - text: Managing Director
        - generic [ref=e570]:
          - img "Elementa Logo" [ref=e572]
          - paragraph [ref=e574]: Implementing OrangeHRM has been a game-changer for our organization. As a remote company with a dynamic workforce, we needed a robust HR management system that could streamline our HR processes and improve overall efficiency. OrangeHRM has significantly enhanced our HR operations, allowing us to focus more on strategic initiatives and less on administrative tasks. Its comprehensive features, ease of use, and excellent support make it an indispensable tool for any organization looking to optimize its HR processes. We highly recommend OrangeHRM to any company seeking a reliable and scalable HR management solution.
          - heading "Earl Dela Torre" [level=5] [ref=e575]
          - text: HR Manager
        - generic [ref=e578]:
          - img "wtfast logo" [ref=e580]
          - paragraph [ref=e582]: OrangeHRM has significantly streamlined HR administration for our small software company. As the HR manager, I've found the Leave Absence feature particularly useful. Its user-friendly interface allows employees to easily submit leave requests, and the automatic system updates eliminate the need for manual paperwork and follow-ups.
          - heading "Hassaan Ahmad" [level=5] [ref=e583]
          - text: CFO
        - generic [ref=e586]:
          - img "sato" [ref=e588]
          - paragraph [ref=e590]: We needed a system able to capture this diversity, highly customizable and easy to use at the same time, a unique combination of complexity and simplicity. We were also looking for a solution that would give us flexibility to have a gradual, step-by-step implementation process, allowing us to move at our own pace. And we found all of that in OrangeHRM!
          - heading "Irina Rogozhina" [level=5] [ref=e591]
          - text: European HR Generalist
        - generic [ref=e594]:
          - img "Fabian Di Gregorio" [ref=e596]
          - paragraph [ref=e598]: Some years ago, we embarked on a detailed and comprehensive analysis of the Market to identify an HR Management system that would fully meet our Organizational requirements and allow us to prioritize and streamline our business processes. We recognized OrangeHRM as being the best solution for us. The key factors in our decision-making process were the functionality offered by the product, a user-friendly and intuitive interface, language translation and of course pricing.
          - heading "Fabian Di Gregorio" [level=5] [ref=e599]
          - text: Finance/Human Resources Regional Manager
        - generic [ref=e602]:
          - img "Maria Glezos" [ref=e604]
          - paragraph [ref=e606]: OrangeHRM is a project we're taking very seriously as it's a very exciting and important change for us to move to this system. I can see that OrangeHRM takes their work in transitioning clients as seriously as we are taking in making the transition to your application. As mentioned, we'd considered ADP and a few other applications in an evaluation process and thanks to your good work and patience and in the apparent friendly user interface and customizeability of your system, the decision became very easy to make the change.
          - heading "Maria Glezos" [level=5] [ref=e607]
          - text: Director of HR, Benefits & Administration
        - generic [ref=e610]:
          - img "S. Callan" [ref=e612]
          - paragraph [ref=e614]: OrangeHRM has provided our small non-profit with the ability to seamlessly onboard, train and maintain employee information in our field, without using multiple spreadsheets. This customizable system is easy to learn and utilize, and the customer service team far surpasses others software systems currently used. OrangeHRM is highly recommended by Affinity.
          - heading "Stephanie Callan" [level=5] [ref=e615]
          - text: Director of Administration
        - generic [ref=e618]:
          - img "GuillermoCogorno" [ref=e620]
          - paragraph [ref=e622]: We chose OrangeHRM due to the flexibility they offer, especially within our industry. OrangeHRM offers a flexible solution, and people. They understood what challenges we faced, and offered a solution that could fit with our organization, and not the other way round, which many other suppliers do. OrangeHRM has made it easy for us to choose what modules we felt were needed at specific times. We are really excited to watch how we progress even more, and see what the future holds.
          - heading "Guillermo Cogorno" [level=5] [ref=e623]
          - text: HR Director
        - generic [ref=e626]:
          - img "Dawn Lambert" [ref=e628]
          - paragraph [ref=e630]: There has been a significant improvement in our ability to track important information regarding leave ever since we started using this system in 2022. I have found the system to be user friendly both as an Administrator and end user. It gives our team a sense of ownership in the management of their leave and personal details as they can track leave and update their personal details.
          - heading "Dawn Lambert" [level=5] [ref=e631]
          - text: Human Resource and Training Manager
        - generic [ref=e634]:
          - img "ORange" [ref=e636]
          - paragraph [ref=e638]: OrangeHRM has everything a HR department needs to function to its fullest potential in just one system. Representatives of OrangeHRM are willing to spend time, build things up and provide demonstrations before commitment, which were amazing and very informative. My experience with OrangeHRM is certainly positive and beneficial for my work!
          - heading "Andreas Tziarras" [level=5] [ref=e639]
          - text: Managing Director
        - generic [ref=e642]:
          - img "Elementa Logo" [ref=e644]
          - paragraph [ref=e646]: Implementing OrangeHRM has been a game-changer for our organization. As a remote company with a dynamic workforce, we needed a robust HR management system that could streamline our HR processes and improve overall efficiency. OrangeHRM has significantly enhanced our HR operations, allowing us to focus more on strategic initiatives and less on administrative tasks. Its comprehensive features, ease of use, and excellent support make it an indispensable tool for any organization looking to optimize its HR processes. We highly recommend OrangeHRM to any company seeking a reliable and scalable HR management solution.
          - heading "Earl Dela Torre" [level=5] [ref=e647]
          - text: HR Manager
        - generic [ref=e650]:
          - img "wtfast logo" [ref=e652]
          - paragraph [ref=e654]: OrangeHRM has significantly streamlined HR administration for our small software company. As the HR manager, I've found the Leave Absence feature particularly useful. Its user-friendly interface allows employees to easily submit leave requests, and the automatic system updates eliminate the need for manual paperwork and follow-ups.
          - heading "Hassaan Ahmad" [level=5] [ref=e655]
          - text: CFO
        - generic [ref=e658]:
          - img "sato" [ref=e660]
          - paragraph [ref=e662]: We needed a system able to capture this diversity, highly customizable and easy to use at the same time, a unique combination of complexity and simplicity. We were also looking for a solution that would give us flexibility to have a gradual, step-by-step implementation process, allowing us to move at our own pace. And we found all of that in OrangeHRM!
          - heading "Irina Rogozhina" [level=5] [ref=e663]
          - text: European HR Generalist
        - generic [ref=e666]:
          - img "Fabian Di Gregorio" [ref=e668]
          - paragraph [ref=e670]: Some years ago, we embarked on a detailed and comprehensive analysis of the Market to identify an HR Management system that would fully meet our Organizational requirements and allow us to prioritize and streamline our business processes. We recognized OrangeHRM as being the best solution for us. The key factors in our decision-making process were the functionality offered by the product, a user-friendly and intuitive interface, language translation and of course pricing.
          - heading "Fabian Di Gregorio" [level=5] [ref=e671]
          - text: Finance/Human Resources Regional Manager
        - generic [ref=e674]:
          - img "Maria Glezos" [ref=e676]
          - paragraph [ref=e678]: OrangeHRM is a project we're taking very seriously as it's a very exciting and important change for us to move to this system. I can see that OrangeHRM takes their work in transitioning clients as seriously as we are taking in making the transition to your application. As mentioned, we'd considered ADP and a few other applications in an evaluation process and thanks to your good work and patience and in the apparent friendly user interface and customizeability of your system, the decision became very easy to make the change.
          - heading "Maria Glezos" [level=5] [ref=e679]
          - text: Director of HR, Benefits & Administration
    - generic [ref=e680]:
      - generic [ref=e681]:
        - generic [ref=e684]:
          - heading "Frequently Asked Questions" [level=2] [ref=e685]
          - paragraph [ref=e687]: Everything you need to know about OrangeHRM
        - generic [ref=e691]:
          - generic [ref=e692]:
            - heading [level=2] [ref=e693]:
              - button "Does OrangeHRM offer a free version?" [expanded] [ref=e694] [cursor=pointer]
            - generic "Does OrangeHRM offer a free version?" [ref=e695]: Yes! The OrangeHRM Starter is our free, open-source version designed for small businesses looking to automate HR tasks like employee management, leave tracking, and reporting.
          - heading [level=2] [ref=e698]:
            - button "Is there a free trial?" [ref=e699] [cursor=pointer]
          - heading [level=2] [ref=e701]:
            - button "What is the difference between the OrangeHRM Starter and Advanced?" [ref=e702] [cursor=pointer]
          - heading [level=2] [ref=e704]:
            - button "Is OrangeHRM cloud-based or on-premise?" [ref=e705] [cursor=pointer]
          - heading [level=2] [ref=e707]:
            - button "How is OrangeHRM priced?" [ref=e708] [cursor=pointer]
          - heading [level=2] [ref=e710]:
            - button "What systems does OrangeHRM integrate with?" [ref=e711] [cursor=pointer]
          - heading [level=2] [ref=e713]:
            - button "Can I upgrade from the free version to Advanced?" [ref=e714] [cursor=pointer]
          - heading [level=2] [ref=e716]:
            - button "How do I get started with OrangeHRM?" [ref=e717] [cursor=pointer]
          - heading [level=2] [ref=e719]:
            - button "How long does it take to implement OrangeHRM?" [ref=e720] [cursor=pointer]
          - heading [level=2] [ref=e722]:
            - button "How does OrangeHRM protect my employee data?" [ref=e723] [cursor=pointer]
          - heading [level=2] [ref=e725]:
            - button "Is OrangeHRM GDPR compliant?" [ref=e726] [cursor=pointer]
          - heading [level=2] [ref=e728]:
            - button "Does OrangeHRM have a mobile app?" [ref=e729] [cursor=pointer]
          - heading [level=2] [ref=e731]:
            - button "Does OrangeHRM support AI features?" [ref=e732] [cursor=pointer]
          - heading [level=2] [ref=e734]:
            - button "Is OrangeHRM suitable for small businesses?" [ref=e735] [cursor=pointer]
          - heading [level=2] [ref=e737]:
            - button "Can OrangeHRM be customized for my industry?" [ref=e738] [cursor=pointer]
          - heading [level=2] [ref=e740]:
            - button "Does OrangeHRM support multi-location or global teams?" [ref=e741] [cursor=pointer]
          - heading [level=2] [ref=e743]:
            - button "What kind of customer support does OrangeHRM provide?" [ref=e744] [cursor=pointer]
          - heading [level=2] [ref=e746]:
            - button "How do I contact OrangeHRM support for technical or general inquiries?" [ref=e747] [cursor=pointer]
      - generic [ref=e749]:
        - generic [ref=e750]:
          - img "Team Member" [ref=e751]
          - img "Team Member" [ref=e752]
          - img "Team Member" [ref=e753]
        - heading [level=4] [ref=e754]:
          - strong [ref=e755]: Still have questions?
        - paragraph [ref=e756]: Can’t find the answer you’re looking for? Talk to one of our product experts today!
        - button [ref=e757] [cursor=pointer]:
          - link "Contact Sales" [ref=e758]:
            - /url: /contact-sales
  - contentinfo [ref=e759]:
    - generic [ref=e763]:
      - generic [ref=e766]:
        - link [ref=e768] [cursor=pointer]:
          - /url: /
          - img "OrangeHRM Logo" [ref=e769]
        - generic [ref=e771]:
          - img "users-love-us" [ref=e774]
          - img "CoreHR_HighPerformer_HighPerformer" [ref=e777]
          - img "sourceforge-user-reviews" [ref=e780]
          - link [ref=e784] [cursor=pointer]:
            - /url: https://sourceforge.net/software/product/OrangeHRM/?pk_campaign=badge&pk_source=vendor
            - img "OrangeHRM Advanced Reviews" [ref=e785]
          - img "CoreHR_HighPerformer_HighPerformer" [ref=e788]
          - img "users-love-us" [ref=e791]
      - generic [ref=e793]:
        - generic [ref=e795]:
          - heading "Company" [level=5] [ref=e796]
          - list [ref=e797]:
            - listitem [ref=e798]:
              - link "About Us" [ref=e799] [cursor=pointer]:
                - /url: https://orangehrm.com/company/about-us
            - listitem [ref=e800]:
              - link "Become a Partner" [ref=e801] [cursor=pointer]:
                - /url: https://orangehrm.com/why-orangehrm/partners/partner-programs
            - listitem [ref=e802]:
              - link "Contact Us" [ref=e803] [cursor=pointer]:
                - /url: https://orangehrm.com/company/contact
            - listitem [ref=e804]:
              - link "Press Releases" [ref=e805] [cursor=pointer]:
                - /url: https://orangehrm.com/company/press-releases
            - listitem [ref=e806]:
              - link "News Articles" [ref=e807] [cursor=pointer]:
                - /url: https://orangehrm.com/company/news-articles
            - listitem [ref=e808]:
              - link "Careers" [ref=e809] [cursor=pointer]:
                - /url: https://orangehrm.com/company/careers
            - listitem [ref=e810]:
              - link "Contact Sales" [ref=e811] [cursor=pointer]:
                - /url: https://orangehrm.com/contact-sales
            - listitem [ref=e812]:
              - link "Our Offices" [ref=e813] [cursor=pointer]:
                - /url: https://orangehrm.com/company/about-us
            - listitem [ref=e814]:
              - link "Help Portal" [ref=e815] [cursor=pointer]:
                - /url: https://help.orangehrm.com
            - listitem [ref=e816]:
              - link "AI Help Desk" [ref=e817] [cursor=pointer]:
                - /url: https://aihelpdesk.orangehrm.com/
            - listitem [ref=e818]:
              - link "CS & Support" [ref=e819] [cursor=pointer]:
                - /url: https://help.orangehrm.com/hc/en-us/articles/54232712645913
        - generic [ref=e821]:
          - heading "Resources" [level=5] [ref=e822]
          - list [ref=e823]:
            - listitem [ref=e824]:
              - link "E-Books" [ref=e825] [cursor=pointer]:
                - /url: https://orangehrm.com/resources/e-books
            - listitem [ref=e826]:
              - link "Blog" [ref=e827] [cursor=pointer]:
                - /url: https://orangehrm.com/resources/blog
            - listitem [ref=e828]:
              - link "HR Dictionary" [ref=e829] [cursor=pointer]:
                - /url: https://orangehrm.com/resources/hr-dictionary
            - listitem [ref=e830]:
              - link "Advanced Overview" [ref=e831] [cursor=pointer]:
                - /url: https://orangehrm.com/assets/Documents/pdf/Product-Overview.pdf
            - listitem [ref=e832]:
              - link "Data Security Promise" [ref=e833] [cursor=pointer]:
                - /url: https://orangehrm.com/resources/other-resources/data-security-promise
            - listitem [ref=e834]:
              - link "OrangeHRM AI Principles" [ref=e835] [cursor=pointer]:
                - /url: https://orangehrm.com/ai-principles
            - listitem [ref=e836]:
              - link "Product Updates" [ref=e837] [cursor=pointer]:
                - /url: https://orangehrm.com/product-updates
        - generic [ref=e839]:
          - heading "Policies" [level=5] [ref=e840]
          - list [ref=e841]:
            - listitem [ref=e842]:
              - link "Privacy Policy" [ref=e843] [cursor=pointer]:
                - /url: https://orangehrm.com/policies/orangehrm-privacy-policy
            - listitem [ref=e844]:
              - link "Service Privacy Policy" [ref=e845] [cursor=pointer]:
                - /url: https://orangehrm.com/policies/orangehrm-service-privacy-policy
            - listitem [ref=e846]:
              - link "General Public License" [ref=e847] [cursor=pointer]:
                - /url: https://orangehrm.com/policies/gnu-general-public-license
            - listitem [ref=e848]:
              - link "Commercial License" [ref=e849] [cursor=pointer]:
                - /url: https://orangehrm.com/assets/Uploads/OrangeHRM-Commercial-License.pdf
            - listitem [ref=e850]:
              - link "DPF Privacy Policy" [ref=e851] [cursor=pointer]:
                - /url: https://orangehrm.com/assets/Documents/DPF-Privacy-Policy.pdf
            - listitem [ref=e852]:
              - link "Modern Day Slavery Statement" [ref=e853] [cursor=pointer]:
                - /url: https://orangehrm.com/assets/Documents/policies/orangehrm-modern-slavery-statement.pdf?_gl=1*sh1nzz*_gcl_au*MjkzNzAzODc0LjE3NDY1MDk2NDIuMTM0NTAzNDkwMi4xNzUwMjI4ODE5LjE3NTAyMjg4NDM.
            - listitem [ref=e854]:
              - link "Cookie Declaration" [ref=e855] [cursor=pointer]:
                - /url: https://orangehrm.com/policies/cookie-declaration
        - generic [ref=e857]:
          - heading "Alternatives" [level=5] [ref=e858]
          - list [ref=e859]:
            - listitem [ref=e860]:
              - link "Freshteam Alternative" [ref=e861] [cursor=pointer]:
                - /url: https://orangehrm.com/freshteam-alternative
    - generic [ref=e864]:
      - paragraph [ref=e868]: OrangeHRM Inc. © 2026 All Rights Reserved.
      - generic [ref=e869]:
        - list [ref=e871]:
          - listitem [ref=e872]:
            - link [ref=e873] [cursor=pointer]:
              - /url: https://www.facebook.com/OrangeHRM
              - img "facebook" [ref=e875]
          - listitem [ref=e876]:
            - link [ref=e877] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/orangehrm/mycompany/
              - img "linkedin" [ref=e879]
          - listitem [ref=e880]:
            - link [ref=e881] [cursor=pointer]:
              - /url: https://x.com/orangehrm
              - img "youtube" [ref=e883]
          - listitem [ref=e884]:
            - link [ref=e885] [cursor=pointer]:
              - /url: https://www.youtube.com/user/orangehrm
              - img "linkedin" [ref=e887]
          - listitem [ref=e888]:
            - link [ref=e889] [cursor=pointer]:
              - /url: https://www.instagram.com/orangehrm_inc
              - img "linkedin" [ref=e891]
        - link "Site Map" [ref=e893] [cursor=pointer]:
          - /url: /site-map
  - iframe [ref=e894]:
    
```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | 
  3  | const BASE_URL = "https://orangehrm.com/";
  4  | 
  5  | test.describe("OrangeHRM Website - Smoke & UI Tests", () => {
  6  | 
  7  |     test("validate OrangeHRM Website title", async ({ page }) => {
  8  |         await page.goto(BASE_URL);
  9  |         await expect(page).toHaveTitle(/OrangeHRM/);
  10 |     });
  11 | 
  12 |     test("validate page loads successfully (200 OK)", async ({ page }) => {
  13 |         const response = await page.goto(BASE_URL);
  14 |         expect(response.status()).toBeLessThan(400);
  15 |     });
  16 | 
  17 |     test("validate OrangeHRM logo is visible in header", async ({ page }) => {
  18 |         await page.goto(BASE_URL);
  19 |         const logo = page.locator("header img[alt*='OrangeHRM' i]").first();
  20 |         await expect(logo).toBeVisible();
  21 |     });
  22 | 
  23 |     test("validate main navigation menu is visible", async ({ page }) => {
  24 |         await page.goto(BASE_URL);
  25 |         const nav = page.locator("nav").first();
  26 |         await expect(nav).toBeVisible();
  27 |     });
  28 | 
  29 |     test("validate key navigation links are present", async ({ page }) => {
  30 |         await page.goto(BASE_URL);
  31 |         const expectedLinks = ["Products", "Pricing", "Resources"];
  32 |         for (const linkText of expectedLinks) {
  33 |             const link = page.getByRole("link", { name: linkText, exact: false }).first();
  34 |             await expect(link).toBeVisible();
  35 |         }
  36 |     });
  37 | 
  38 |     test("validate 'Request A Demo' CTA button is visible and clickable", async ({ page }) => {
  39 |         await page.goto(BASE_URL);
  40 |         const demoButton = page.getByRole("link", { name: /request.*demo/i }).first();
  41 |         await expect(demoButton).toBeVisible();
  42 |         await expect(demoButton).toHaveAttribute("href", /.+/);
  43 |     });
  44 | 
  45 |     test("validate clicking 'Request A Demo' navigates away from homepage", async ({ page }) => {
  46 |         await page.goto(BASE_URL);
  47 |         const demoButton = page.getByRole("link", { name: /request.*demo/i }).first();
  48 |         await demoButton.click();
  49 |         await page.waitForLoadState("domcontentloaded");
  50 |         expect(page.url()).not.toBe(BASE_URL);
  51 |     });
  52 | 
  53 |     test("validate footer contains copyright text", async ({ page }) => {
  54 |         await page.goto(BASE_URL);
  55 |         const footer = page.locator("footer");
  56 |         await expect(footer).toContainText(/©|copyright/i);
  57 |     });
  58 | 
  59 |     test("validate footer contains OrangeHRM branding", async ({ page }) => {
  60 |         await page.goto(BASE_URL);
  61 |         const footer = page.locator("footer");
  62 |         await expect(footer).toContainText(/OrangeHRM/i);
  63 |     });
  64 | 
  65 |     test("validate no broken heading structure (H1 exists)", async ({ page }) => {
  66 |         await page.goto(BASE_URL);
  67 |         const h1 = page.locator("h1");
  68 |         await expect(h1.first()).toBeVisible();
  69 |     });
  70 | 
  71 |     test("validate page is responsive on mobile viewport", async ({ page }) => {
  72 |         await page.setViewportSize({ width: 375, height: 812 });
  73 |         await page.goto(BASE_URL);
  74 |         await expect(page.locator("body")).toBeVisible();
  75 |         // Mobile menu toggle is a common pattern - adjust selector once you inspect the live DOM
  76 |         const mobileMenuToggle = page.locator("[aria-label*='menu' i], button.hamburger, .menu-toggle").first();
  77 |         if (await mobileMenuToggle.count() > 0) {
  78 |             await expect(mobileMenuToggle).toBeVisible();
  79 |         }
  80 |     });
  81 | 
  82 |     test("validate page has no console errors on load", async ({ page }) => {
  83 |         const consoleErrors = [];
  84 |         page.on("console", (msg) => {
  85 |             if (msg.type() === "error") consoleErrors.push(msg.text());
  86 |         });
  87 |         await page.goto(BASE_URL);
  88 |         await page.waitForLoadState("networkidle");
> 89 |         expect(consoleErrors, `Console errors found: ${consoleErrors.join(", ")}`).toHaveLength(0);
     |                                                                                    ^ Error: Console errors found: Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 (), Failed to load resource: the server responded with a status of 429 ()
  90 |     });
  91 | 
  92 | });
```