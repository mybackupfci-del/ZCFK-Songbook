import { Song, BookType } from './../types';

// Helper to generate a UUID (needed for programmatic data generation in this static file)
const generateUuid = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
  var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
  return v.toString(16);
});

// Roman to Arabic numeral conversion map
const romanToArabicMap: { [key: string]: number } = {
  I: 1, II: 2, III: 3, IV: 4, V: 5,
  VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, // Added up to X for potential future use
};

// Original raw Bylaw content (from the previous turn's bylawData.ts)
const rawBylawContent = `[ARTICLE] Article I
[TITLE_UNDER_ARTICLE] THE FELLOWSHIP

[SECTION] Section 1: The name of the Fellowship
The name of the Fellowship shall be called Zomi Christian Fellowship, Kolkata, in short ZCFK, hereafter referred to as 'the Fellowship', unless specified otherwise.

[CLAUSE] Clause A: The name “Zomi Christian Fellowship, Kolkata" or "Kolkata Zomi Christian Fellowship" or any analogous term in reference to it shall be treated as synonymous and interchangeable.

[CLAUSE] Clause B: The name of the Fellowship shall not be subjected to change, modification or alteration except through the procedure of amendment given in Article IX.

[SECTION] Section 2: Brief History of the Fellowship
The Zomi Christian Fellowship, Kolkata, has been founded on the 25th of October, 1987 by a number of Zomi officers, students, and the Zomi laity living in the city of Kolkata (then Calcutta). It has been established to cater to the spiritual needs and welfare of its members through worship services and holy celebrations and to facilitate the perpetuation of their traditional and cultural values and practices in this home-away-from-home. The Fellowship is composed of members coming together from various denominational backgrounds, upbringings and local teachings. As such, the Fellowship has assumed a very accommodating and unorthodox character since its very inception. A strong thread of unity, harmony and understanding runs through the bedrock of the Fellowship. Spiritual welfare has been the primary objective of the Fellowship and its members have exerted constant efforts to achieve the same for themselves in particular and to all fellow humans in general. The Fellowship has always encouraged ventures and missions for the extension of the Kingdom of God and service to mankind. The Fellowship endeavours to share and contribute whatever resource and means it has towards that end.

[SECTION] Section 3: Administration and governance of the Fellowship
The Fellowship shall be administered and governed by the Executive Committee in accordance with the Bylaw of the Fellowship.

[SECTION] Section 4: Operation area of the Fellowship
The operational areas of the Fellowship shall include the followings -

[CLAUSE] Clause A: The city of Kolkata and its outlying suburbs and satellite townships.

[CLAUSE] Clause B: Any place apart from Clause A above, provided that the member therefrom consents to the provisions of the Bylaw especially, but not limited to, Section 7 Clauses B and C and Section 8 of Article IV through a formal communication to the Executive Committee.

[SECTION] Section 5: Properties
[CLAUSE] Clause A: Any material, tangible or otherwise, which are made, created, purchased or otherwise acquired via gift/donation etc. by the Fellowship shall be the property of the Fellowship and as such the Fellowship shall have the sole right of ownership on such properties.

[CLAUSE] Clause B: The rules & regulations, including but not limited to creation, purchase, renting, maintenance, repair, servicing etc. pertaining to said property or properties shall be as decided by the Executive Committee or any subcommittee designated by it for the purpose.

[ARTICLE] Article II
[TITLE_UNDER_ARTICLE] THE BYLAW

[SECTION] Section 1: The Fellowship shall have its own Bylaw, herein referred to as 'the Bylaw' unless specified otherwise.

[SECTION] Section 2: While the word "Bylaw" is preferred over "Byelaw", the latter, wherever it may be used in any part including the Foreword etc., shall mean the same as the former for all intent and purposes.

[SECTION] Section 3: The Bylaw and any amendments thereof shall in no way contradict or be inconsistent with the Gospel of the Holy Bible.

[SECTION] Section 4: The language of the Bylaw shall be English language.
[CLAUSE] Clause A: Unless specified otherwise by the Executive Committee, beside the English language, no other particular language or dialect shall be officially used to put the Bylaw in print.
[CLAUSE] Clause B: As for quoting, representing or interpreting the Bylaw, the language or dialect of all the Zomi constituent tribes shall be treated equal and freely employable.

[SECTION] Section 5: In the event of any ambiguity or contradiction with respect to interpretation of any provisions of the Bylaw, the interpretation of the Executive Committee or any subcommittee it may authorise for the purpose, shall be final and binding.

[ARTICLE] Article III
[TITLE_UNDER_ARTICLE] AIMS AND OBJECTIVES

[SECTION] Section 1: The Zomi Christian Fellowship, Kolkata professes and affirms the following as its aims and objectives -
[CLAUSE] Clause A: To strive for the upliftment and spiritual growth of the members of the Fellowship.
[CLAUSE] Clause B: To strengthen and facilitate the ministry of the Fellowship towards the extension of the Kingdom of God and its efforts towards achievement of spiritual fulfilment of its members.
[CLAUSE] Clause C: To render mutual assistance in times of adversity and to share in the joys in times of good fortune and happiness.
[CLAUSE] Clause D: To maintain the integrity and practices of our cultural and traditional values so as to ensure their furtherance, perpetuation and conservation.
[CLAUSE] Clause E: To facilitate Christian worship, communion and oblations of members who come from various denominational commitments and affiliations.
[CLAUSE] Clause F: To promote and pursue the principles of peace, harmony and mutual tolerance for the survival and welfare of the humankind.
[CLAUSE] Clause G: To render charitable, philanthropic and humanitarian services to our utmost capacity and share the bounties of the Lord to everyone irrespective of creed, caste, race, colour, nationality, community, religion, gender, or natural orientation.
[CLAUSE] Clause H: To establish cordial relationships, wherever and whenever possible, with organizations or fellowships having similar aims and objectives without compromising the Bylaw of the Fellowship.
[CLAUSE] Clause I: To extend hospitality in every possible way and without discrimination to whosoever knocks the Fellowship's door in genuine desperation and need.
[CLAUSE] Clause J: To undertake to our best efforts, relief and rehabilitation measures during natural or manmade calamities wherever necessary; and
[CLAUSE] Clause K: To wholeheartedly undertake any such activity that may enhance the quality of the spiritual, cultural and daily lives, especially, but not limited to, that of the Zomi people living in the operational areas of the Fellowship.

[ARTICLE] Article IV
[TITLE_UNDER_ARTICLE] MEMBERSHIP

[SECTION] Section 1: Definition
[CLAUSE] Clause A: The terms - member, members or membership shall refer to member or members or membership of the Fellowship.
[CLAUSE] Clause B: Acquiring membership does not compromise or hinder the member's primary affiliation with his or her parent organization.

[SECTION] Section 2: Subscription of membership
For any person to become or remain a member, he/she must fulfil the following -
[CLAUSE] Clause A: If already a member, he/she must renew his/her membership for every Calendar Year by paying such annual renewal amount as may be fixed by the Executive Committee.
[CLAUSE] Clause B: If he/she wishes to become a member, he/she must consent to be governed by the Bylaw through a duly filled and signed Membership Registration Form as mandated by the Executive Committee and pay such registration amount with or without the membership fee as may be fixed by the Executive Committee. In such cases of fresh registration, membership shall be reckoned from the date of completion of these requirements.
[CLAUSE] Clause C: Membership is valid for one Calendar Year (January to December) and the same needs to be renewed for every Calendar Year if the member so wishes. Extension time with grace period for said renewal is till 31st March.

[SECTION] Section 3: Provisions for members in case of adversity
In the event of death or hospitalization with serious illness (once in a calendar year for the same person to be considered), the Fellowship will provide financial support in the form of condolence, consolation or aid, as the case may be and to the tune of amount as may be decided by the Executive Committee as below –
[CLAUSE] Clause A: For the condolence of deceased member.
[CLAUSE] Clause B: For the condolence of deceased parent(s) of members, regardless of the place of residence of said parent(s).
[CLAUSE] Clause C: For members hospitalized with serious illness within the operational area of Article I Section 4 Clause A.
[CLAUSE] Clause D: For parent(s) of members i.e. said parent(s) hospitalized with serious illness within the operational area of Article I Section 4 Clause A, even if said parent(s) are not members.

[SECTION] Section 4: Provisions for members in case of marriage
[CLAUSE] Clause A: If the marriage is to be solemnized through Holy Matrimony or in case either of the party to the marriage is a non-member and consequently the marriage is solemnized through the applicable practice thereof and provided formal invitation is extended to the Fellowship, a gift package whose content or amount may be decided by the Executive Committee from time to time shall be presented as felicitation to the couple. For the purpose of this clause, either or both the groom and bride shall be a member.
[CLAUSE] Clause B: In case the marriage had already occurred otherwise and the couple requested that it be formalized or validated by the Fellowship, No Objection Certificate(s) from the parent organization(s) or church(es) shall be compulsorily obtained by the couple and then submitted to the Executive Committee. Then, after the Executive Committee is satisfied with the submissions of the couple including the NOC, the Fellowship shall perform such formalization or validation ceremony as per its practice whereupon the gift package mentioned in Clause A above shall be applicable. For the purpose of this clause, either or both the husband and wife shall be a member and further, both shall consent to the terms of this clause or any other such rules or norms mandated by the Executive Committee for the purpose.

[SECTION] Section 5: Provisions for members in case of birth of baby
In case of a member(s) blessed with a baby or babies, a package whose content or amount may be decided by the Executive Committee from time to time shall be presented as congratulatory gift to the parents. For the purpose of this clause, either or both the parents shall be a member and further provided the birth of the baby or babies take(s) place in the operational area of Article I Section 4 Clause A.

[SECTION] Section 6: Categories of membership
Considering the present-day realities of people shifting to different places which is often necessitated on account of their job or otherwise and in view of the bonding a member has with the Fellowship, membership shall be comprised of the following -
[CLAUSE] Clause A: Town Members
These are the members who reside in the operational area of Article I Section 4 Clause A. Such members are considered to have very less to no inconvenience in physically participating in the services and activities of the Fellowship.
[CLAUSE] Clause B: Patron Members
These are the members who reside in the operational area of Article I Section 4 Clause B and with the provisions therein. Such members, on account of their place of residence are unable to regularly participate in the services and activities of the Fellowship. However, in view of their willingness to become or remain a member despite the said inability, they shall be regarded as Patron Members.

[SECTION] Section 7: Grounds on which membership may be forfeited
Membership may be forfeited or terminated on account of any of the following situations –
[CLAUSE] Clause A: A member voluntarily giving up his or her membership.
[CLAUSE] Clause B: A member failing to renew his or her membership as per Section 2 Clause C of this Article.
[CLAUSE] Clause C: For members who reside in the operational area of Article I Section 4 Clause B i.e. Patron Members, if the member(s) fail to submit their willingness to remain a member within 7 days from leaving the operational area of Article I Section 4 Clause A.
[CLAUSE] Clause D: If any conduct of a member is called into question on account of it being presumed to be violative of the Bylaw or the Fellowship, he or she shall be given an opportunity to be duly heard by the Executive Committee or any subcommittee constituted by it for the purpose. After the said hearing, if the Committee or subcommittee decides in the affirmative, his or her membership shall be terminated.
[CLAUSE] Clause E: If a member establishes or caused to establish any organization that may run in conflict with the Bylaw or the Fellowship, he or she shall be given an opportunity to be duly heard by the Executive Committee or any subcommittee constituted by it for the purpose. After the said hearing, if the Committee or subcommittee decides in the affirmative, his or her membership shall be terminated.

[SECTION] Section 8: Exceptions as to certain provisions of the Article
In consideration of the practical and physical possibilities or lack thereof and with the aim to avoid any confusion and / or misunderstanding, the Executive Committee shall have the power to make any other exceptions or modifications as to the provisions of Section 3, Section 4 and Section 5 of this Article if it considers necessary in the interest of the Fellowship. Such exceptions or modifications shall not be deemed to be an amendment of the Bylaw for the purposes of Article IX.

[ARTICLE] Article V
[TITLE_UNDER_ARTICLE] THE EXECUTIVE COMMITTEE, OTHER COMMITTEES AND ELECTIONS

[SECTION] Section 1: The Executive Committee
[CLAUSE] Clause A: There shall be an Executive Committee to conduct the overall business and general administration of the Fellowship.
[CLAUSE] Clause B: The decision or opinion of the Executive Committee shall be final and binding. Further, the Executive Committee shall have the power and authority to deliberate and take decisions on any matter which is not specifically mentioned in the Bylaw as it deems necessary in the interest of the Fellowship.
[CLAUSE] Clause C: The Executive Committee may delegate its powers and functions by instituting subsidiary committees or departments as and when necessary.

[SECTION] Section 2: Composition of the Executive Committee
The Executive Committee shall be headed by a Chairman and shall comprise of the following -
[CLAUSE] Clause A: The Chairman, the Vice Chairman, the Secretary, the Finance Secretary and the Mission Secretary – each of whom shall be elected directly as per the provision(s) of Section 11 of this Article.
[CLAUSE] Clause B: Any other post(s) as may be considered necessary by the Executive Committee each of whom shall be elected directly as per the provision(s) of Section 11 of this Article.
[CLAUSE] Clause C: Any other member as may be considered necessary by the Executive Committee - each of whom may be elected directly as per the provision(s) of Section 11 of this Article or nominated by the Executive Committee.
[CLAUSE] Clause D: Minister/Pastor or Chaplain and Adviser(s), if any of the Fellowship as ex-officio members.
[CLAUSE] Clause E: Any change in the composition of the Executive Committee including, but not limited to addition or deletion of the post(s) shall be decided by the Executive Committee and the same shall not be deemed to be an amendment of the Bylaw for the purposes of Article IX.

[SECTION] Section 3: Powers and Functions of the Executive Committee
[CLAUSE] Clause A: The Executive Committee is vested with the highest power to pass any bill, decision or amendment of the Bylaw subject to Article IX. In the event of any dispute, discrepancy, arbitration or interpretation of the Bylaw and in transaction of the Fellowship's business and administration, the decision of the Executive Committee shall be final and binding.
[CLAUSE] Clause B: The Executive Committee shall liaise with any other organization(s) on behalf of the Fellowship or any organ thereof if and when necessary.
[CLAUSE] Clause C: Subject to Clauses B, F and G of Section 10 of this Article, the Executive Committee shall create, commission or dissolve any other committees, subcommittees, ancillary committees, departments etc. as it deemed necessary.
[CLAUSE] Clause D: Such other committees, subcommittees, ancillary committees, departments etc. shall seek and obtain the prior approval of the Executive Committee for any project or programme they plan or propose to implement. The Executive Committee may subject such proposals, projects or programmes to scrutiny, review or analysis before according its consent.
[CLAUSE] Clause E: Such other committees, subcommittees, ancillary committees, departments etc. shall compulsorily obtain the Executive Committee's approval and sanction if they wish to set out for themselves a financial budget. They shall also submit audit reports to the Executive Committee.
[CLAUSE] Clause F: Such other committees, subcommittees, ancillary committees, departments etc. shall be answerable to the Executive Committee for all their acts of commission or omission.

[SECTION] Section 4: Chairman of the Executive Committee
[CLAUSE] Clause A: The Chairman is the head of the Executive Committee and the Fellowship.
[CLAUSE] Clause B: The Chairman chairs every meeting of the Executive Committee or the General Body Meeting of the Fellowship.
[CLAUSE] Clause C: The Chairman may assign the Vice Chairman to chair the meetings or any other tasks on his behalf, if he deems necessary.
[CLAUSE] Clause D: The Chairman is vested with a financial sanctioning power of contingency expenditure upto Rs. 15,000/- (Rupees Fifteen Thousand only) on each occasion subject to a maximum limit of Rs. 50,000/- (Rupees Fifty Thousand only) in one term. These amounts may be revised through a resolution of the Executive Committee and the said revision shall not be deemed to be an amendment of the Bylaw for the purposes of Article IX.

[SECTION] Section 5: Secretary of the Executive Committee
[CLAUSE] Clause A: The Secretary shall record all the meeting proceedings, make circulars and notices, receive mails and make correspondences and any other secretarial work not assigned to any other secretaries.
[CLAUSE] Clause B: The Secretary shall be assisted by one or more Assistant Secretary as may be required. It shall be the Secretary's responsibility and discretion to delegate or allocate any function to the Assistant Secretary(s). The Secretary shall be the coordinator of the Assistant Secretary(s).
[CLAUSE] Clause C: The Secretary shall summon meetings as and when directed by the Chairman.
[CLAUSE] Clause D: The Secretary, in accordance with the Chairman's direction, shall lay down meeting agenda, notify the Committee members and present them in the Executive Committee sittings.
[CLAUSE] Clause E: The Secretary shall obtain the meeting chairman's countersign on the minute records at the end of every proceeding.
[CLAUSE] Clause F: The Secretary shall liaise, on behalf of the Committee or the Fellowship, with any person, organisation etc., especially in respect of written communications and correspondences.
[CLAUSE] Clause G: The Secretary shall maintain and update the membership list and status of the Fellowship including the Census and apprise the Executive Committee of any change or proposal for change therein.
[CLAUSE] Clause H: Until such time as the Executive Committee designates or appoints a Property In-charge or any such position to manage and be responsible for all the Properties mentioned in Article I Section 5, the Secretary shall look after the Properties of the Fellowship.

[SECTION] Section 6: Finance Secretary of the Executive Committee
[CLAUSE] Clause A: The Finance Secretary manages and is responsible for all finance related matters, including the revenues and accounts of the Fellowship.
[CLAUSE] Clause B: The Finance Secretary shall be assisted, if necessary, by an Assistant Finance Secretary.
[CLAUSE] Clause C: The Finance Secretary shall delegate as much function as he may deem necessary to the Assistant Finance Secretary. However, the ultimate responsibility and accountability pertaining to all financial matters lies with the Finance Secretary.
[CLAUSE] Clause D: The Finance Secretary, if absolutely required with no other option available, may be assigned with an additional charge of the Treasurer. The two charges shall however be held by separate individuals as far as practicable.
[CLAUSE] Clause E: If the Finance Secretary assumes the additional charge of the Treasurer, it shall be a must that he maintains separate registers/files for the functions of each profile. And each register/file may be audited in their own right.
[CLAUSE] Clause F: The Finance Secretary shall issue funds only after the sanction of the Chairman or the Executive Committee.
[CLAUSE] Clause G: In case no written sanction is received in advance or is unobtainable at the situation on account of the exigency, that is, the sanction is verbally authorised, the Finance Secretary shall get the payment approved and countersigned by the Chairman or the Secretary at the earliest possible date.
[CLAUSE] Clause H: In view of any unforeseen circumstances or emergencies which require cash, the Finance Secretary shall keep a maximum of Rs. 20,000/- (Rupees Twenty Thousand only) in cash with him. Any utilization of this amount or part thereof shall immediately be brought to the attention of the Executive Committee by the Finance Secretary.
[CLAUSE] Clause I: The Finance Secretary or the Treasurer shall, under all possible circumstances, obtain receipt memos for every financial transaction. If no memo/receipt could be obtained, the Finance Secretary shall prepare an Actual Payee Receipt (APR) on which the payee shall sign and the same shall be countersigned by the Chairman or the Secretary at the earliest convenience.
[CLAUSE] Clause J: Every expenditure shall be corroborated by a receipt/memo or APR duly signed and countersigned by the Chairman or the Secretary.
[CLAUSE] Clause K: The Finance Secretary is responsible for keeping all financial records including registers, files, receipts, memos, APRs etc. updated, accurate and ready for inspection and / or audit at all times. The Finance Secretary shall produce any or all these records as and when required by the Executive Committee or any such committee designated by it for the purpose.
[CLAUSE] Clause L: Being the custodian and trustee of all financial matters of the Fellowship, the Finance Secretary is accountable and answerable to the Executive Committee on the same matters. As such, should there be any case of financial discrepancy – suspected, noticed or otherwise, the decision of the Executive Committee, which may include, but not limited to recovering the deficit amount from the Finance Secretary shall be final and binding.

[SECTION] Section 7: Mission Secretary
[CLAUSE] Clause A: The Mission Secretary is the nodal person for all mission and evangelism activities, programs and projects of the Fellowship.
[CLAUSE] Clause B: The Mission Secretary is responsible for discharging all such duties and functions related to the mission and evangelism endeavours of the Fellowship as prescribed by the Executive Committee from time to time including, but not limited to maintaining all records, financial or otherwise properly accurate and updated etc.
[CLAUSE] Clause C: The Mission Secretary is also entrusted with bringing any agenda, whether new or follow-up which may contribute towards the furtherance of the mission and evangelism works of the Fellowship to the Executive Committee.

[SECTION] Section 8: Minister/Pastor or Chaplain and Adviser(s)
[CLAUSE] Clause A: Any Minister/Pastor or Chaplain and Adviser(s) employed or otherwise appointed by the Fellowship shall function according to and be governed by all such rules and regulations laid down by the Executive Committee.
[CLAUSE] Clause B: Notwithstanding any rules and regulations, agreements etc already made or enacted hitherto, should there be any case of misconduct on the part of the Minister/Pastor or Chaplain and Adviser(s), he/she shall be duly heard by the Executive Committee whose decision thereafter shall be final and binding.

[SECTION] Section 9: Other Committees and Departments
[CLAUSE] Clause A: Any other committees, subcommittees, ancillary committees, departments etc. may be instituted by the Executive Committee as it deemed necessary as per the provisions of the Bylaw.
[CLAUSE] Clause B: All such other committees, subcommittees, ancillary committees, departments etc. shall function under the Executive Committee as per the provisions of the Bylaw.
[CLAUSE] Clause C: In case such other committees, subcommittees, ancillary committees, departments etc. feel the need of having an Advisor or any other such position, they shall nominate a person of their choice and thereon obtain the approval of the Executive Committee.

[SECTION] Section 10: Terms of Office and matters connected therewith or incidental thereto.
[CLAUSE] Clause A: The term of office of the Executive Committee shall be of 2 (two) years from the date of assumption of charge by the elected members for which Section 14 Clause A of this Article shall apply.
[CLAUSE] Clause B: Terms of office of other committees, subcommittees, ancillary committees, departments etc. shall be as below and also read with Section 14 Clause A of this Article:
[SUBCLAUSE] Sub-Clause 1: If the main posts (viz. Chairperson and Secretary) are duly elected by the members through Section 11 of this Article, term of office shall be of two years from the date of assumption of charge.
[SUBCLAUSE] Sub-Clause 2: If the main posts (viz. Chairperson and Secretary) are nominated or appointed by the Executive Committee, the term shall end with the end or otherwise dissolution of the term of the Executive Committee constituting it if not dissolved sooner than that by the Executive Committee.
[CLAUSE] Clause C: In case the Executive Committee's Chairman's post gets vacant for any reason during a term, the Vice Chairman shall become the Chairman immediately and continue so for the remainder of the term. Then, the post of Vice Chairman shall be filled as per the provisions of Clause D of this Section.
[CLAUSE] Clause D: In case any elected member(s) of the Executive Committee, other than the Chairman is/are unable to complete the term for any reason, the resulting vacant post(s) shall be filled for the remainder of the term as below –
[SUBCLAUSE] Sub-Clause 1: The Executive Committee shall nominate any member who it deems eligible as per Section 12 of this Article and said nomination shall need the ratification of the General Body of the Fellowship.
[SUBCLAUSE] Sub-Clause 2: Procedure for the ratification mentioned above in Sub-Clause 1 – the Executive Committee shall give prior intimation to the members of the Fellowship of its plan to seek the ratification in the nearest and suitable gathering of the members of the Fellowship (eg. Church Services etc.). In that gathering, if at least 50% (Fifty Percent) of the eligible members as per Section 11 Clause E of this Article who are present and voting confirms the nomination through a voice vote or any such other suitable method, the required ratification is obtained and the vacant post(s) shall be filled accordingly.
[SUBCLAUSE] Sub-Clause 3: If the ratification as per Sub-Clause 2 above is not obtained i.e. more than 50% (Fifty Percent) of the eligible members as per Section 11 Clause E of this Article who are present and voting deny the ratification, the Executive Committee shall re-nominate another member.
[SUBCLAUSE] Sub-Clause 4: This Clause is to ensure the continuity and proper functioning of the Executive Committee while honouring the mandate of the members of the Fellowship to the best possible extent under the circumstance since organising a full fledge Election mid-term for one or few posts is both very difficult and not prudent considering the required resources and arrangements.
[CLAUSE] Clause E: Provisions in case the Executive Committee is unable to complete its term –
[SUBCLAUSE] Sub-Clause 1: For the purpose of this Clause, the Executive Committee shall be deemed unable to complete its term if, at any given time, at least 2/3 (two-third) of its members cease being members thereof for any reason.
[SUBCLAUSE] Sub-Clause 2: In such a situation, if the remainder of the term is more than or equal to 3 (three) months, the Executive Committee shall be dissolved and fresh elections as per Section 11 of this Article shall be conducted at the earliest. The new Executive Committee so elected shall hold term till the end of said remainder.
[SUBCLAUSE] Sub-Clause 3: If the remainder of the term is less than 3 (three) months, the balance members i.e. members who are still in the Executive Committee shall continue the term as Caretaker Executive Committee till fresh elections are held at the end of the term. The powers and functions of such Caretaker Executive Committee shall be the same as the Executive Committee except the Caretaker Executive Committee shall not exercise Article IX i.e. Amendment of the Bylaw.
[CLAUSE] Clause F: Provision in case of any elected member of other committees, subcommittees, ancillary committees, departments etc. unable to complete the term – if any elected member of any other committees, subcommittees, ancillary committees, departments etc. is unable to complete the term for any reason, the post(s) so falling vacant shall be filled through the procedure given in Clause D above.
[CLAUSE] Clause G: Provision in case of other committees, subcommittees, ancillary committees, departments etc. unable to complete the term –
[SUBCLAUSE] Sub-Clause 1: The inability shall be decided by the procedure given in Clause E Sub-Clause 1 above.
[SUBCLAUSE] Sub-Clause 2: If the committee, subcommittee, ancillary committee, department etc. falls under the category of Clause B Sub-Clause 1 of this Section and provided the Executive Committee decides it is necessary for that committee, subcommittee, ancillary committee, department etc. to continue to function, the procedure given in above Clause E Sub-Clauses 2 and 3 shall be followed.
[SUBCLAUSE] Sub-Clause 3: If the committee, subcommittee, ancillary committee, department etc. falls under the category of Clause B Sub-Clause 2 of this Section and provided the Executive Committee decides it is necessary for that committee, subcommittee, ancillary committee, department etc. to continue to function, then the Executive shall nominate or appoint members for the remainder of the term given in above Clause B Sub-Clause 2.

[SECTION] Section 11: Election Commission and the Election Process
[CLAUSE] Clause A: There shall be an Election Commission constituted by the Executive Committee to conduct elections to the elected posts of the Executive Committee or any other post(s) of other committees, subcommittees, ancillary committees, departments etc. as deemed necessary by the Executive Committee.
[CLAUSE] Clause B: The Election Commission shall comprise of one Chief Election Commissioner who shall head the Commission and any other Election Commissioner(s) as deemed necessary by the Executive Committee.
[CLAUSE] Clause C: The rules and procedures for conducting the election(s) shall be decided by the Executive Committee. The Executive Committee may consider the advice and suggestion of the Election Commission in deciding such rules and procedures. However, said advice(s) and suggestion(s) of the Election Commission shall not be binding on the Executive Committee.
[CLAUSE] Clause D: Both the Executive Committee and the Election Commission shall act in such a manner as to ensure continuity of all activities and functions of the Fellowship.
[CLAUSE] Clause E: Eligible Voters –
[SUBCLAUSE] Sub-Clause 1: All members of the Fellowship who are 18 (Eighteen) years of age or above are eligible to vote in the elections provided he/she is not barred by the Executive Committee.
[SUBCLAUSE] Sub-Clause 2: For barring any eligible voter(s) from voting, the cause therefor shall be duly established and communicated to the said voter(s) by the barring authority i.e. the Executive Committee.
[CLAUSE] Clause F: All members of the Election Commission shall abstain from voting. However, in the eventuality of a stalemate or a tied poll, they may cast their vote to break the deadlock, provided they are members of the Fellowship.
[CLAUSE] Clause G: Commissioning of the newly elected members may be conducted by the Pastor or Chaplain at an appointed date. If no Pastor or Chaplain is available, the Chief Election Commissioner, or any other Elder as assigned by the Election Commission shall perform the Commissioning Ceremony.
[CLAUSE] Clause H: Upon completion of the election process with the handing over and taking over of charge between the incumbent and the newly elected members, the Election Commission shall stand automatically dissolved.

[SECTION] Section 12: Eligibility for becoming member of the Executive Committee, other committees, subcommittees, ancillary committees, departments etc.
[CLAUSE] Clause A: Subject to a member being not less than 18 (Eighteen) years of age, the Executive Committee may lay down any other criteria pertaining to eligibility for becoming an elected member.
[CLAUSE] Clause B: It is desirable that the same criteria be applied to all nominated members including for other committees, subcommittees, ancillary committees, departments etc. like Missions, Sunday School, Youth, Women, Welfare etc. However, in these cases, relaxations may be allowed to such an extent as the Executive Committee may deem necessary in its collective wisdom. Even then, a person of moral integrity and spiritual commitment may be always preferred.
[CLAUSE] Clause C: All members of the Executive Committee and other committees, subcommittees, ancillary committees, departments etc. are to be of sound mind and have no condition which may render him/her untenable for the duties and functions he/she is entrusted with. Further, those holding posts/offices are expected to be financially solvent.

[SECTION] Section 13: Forfeiture, resignation and removal from office
[CLAUSE] Clause A: If any member (elected or nominated) of any committee(s) or department(s) other than the Chairman of the Executive Committee wishes to resign, he/she shall submit his/her letter of resignation clearly stating the reason(s) therefor to the Chairman of the Executive Committee. Acceptance or rejection of such resignation(s) shall be decided by the Chairman in consultation with the Executive Committee.
[CLAUSE] Clause B: If any member (elected or nominated) of any committee(s) or department(s) shall be proven unable to carry on his charge on grounds other than any kind of misconduct, he shall be considered, after obtaining his consent, to have voluntarily resigned, and shall be immediately relieved.
[CLAUSE] Clause C: If any member (elected or nominated) of any committee(s) or department(s) shall be proven of conduct adverse to the principles of the Fellowship including the Bylaw after being duly heard by the Executive Committee, appropriate action which can include, but not limited to relieving him/her from the charge and recovering any misappropriated fund, if applicable shall be taken by the Executive Committee.
[CLAUSE] Clause D: If the Chairman of the Executive Committee wishes to resign or is compelled by inevitable circumstances to vacate his office before completing full term, he shall submit his resignation to the Vice Chairman. The Vice Chairman may accept or reject the Chairman's resignation according to the advice of the Executive Committee.
[CLAUSE] Clause E: In the extraordinary case wherein, in the collective opinion of the Executive Committee, the situation is such that the suspected or accused member (elected or nominated) of any committee(s) or department(s) needs to be temporarily suspended from his/her charge, said member shall be suspended immediately and the charge shall be filled ad-hoc by the Executive Committee if it deems necessary. Then, the Executive Committee or any subcommittee it constitutes for the purpose shall investigate the matter including duly hearing the member. If the member is found guilty, appropriate action which can include, but not limited to relieving him/her from the charge permanently and recovering any misappropriated fund, if applicable shall be taken by the Executive Committee. If the member is acquitted, he/she shall be reinstated to the charge with full dignity and honour.

[SECTION] Section 14: Schedule for major activities and periods associated therewith
With the aim to ensure uniformity, continuity and smooth and efficient functioning of all organs of the Fellowship, all concern shall take necessary steps and actions in order to adhere to the following schedules and timelines.
[CLAUSE] Clause A: Term of office of the Executive Committee and other committees, subcommittees, ancillary committees, departments etc. falling under the category of Section 10 Clause B Sub-Clause 1 of this Article which is of 2 (two) years shall start from February and end in January.
[CLAUSE] Clause B: Elections as per Section 11 of this Article shall be conducted and concluded on the last Sunday of December every 2 (two) years.
[CLAUSE] Clause C: All Audits, pertaining to the Executive Committee including Mission Dept. and other committees, subcommittees, ancillary committees, departments etc. like Women, Children/Sunday School, Property etc. shall be completed by the second Sunday of January every year. The period to be considered for these Audits shall be from January to December of the preceding year.
[CLAUSE] Clause D: The Finance Secretary of the Executive Committee shall present the Annual Finance Report of the Fellowship on the third Sunday of January every year which, inter-alia shall include summary of the Audit Reports mentioned in Clause C above. The period to be considered for this report shall be from January to December of the preceding year.
[CLAUSE] Clause E: The Secretary of the Executive Committee shall present the Annual Secretary Report on the fourth Sunday of January every year. The period to be considered for this report shall be from January to December of the preceding year.
[CLAUSE] Clause F: In case the schedules and timelines given above from Clauses A to Clause E are not adhered to, sincere expeditious efforts shall be done by the concern so as to minimise the delay. Further, in such cases, the Executive Committee shall decide any corrective measures and provisions necessary in order to bring things back to the said schedules and timelines. These corrective measures and provisions which are necessitated by the circumstances shall not be deemed to be an amendment of the Bylaw for the purposes of Article IX.

[ARTICLE] Article VI
[TITLE_UNDER_ARTICLE] MEETINGS AND CONVENTIONS

[SECTION] Section 1: Meetings of the Executive Committee
[CLAUSE] Clause A: The Secretary shall, on behalf of Executive Committee, summon meetings as and when directed by the Chairman.
[CLAUSE] Clause B: There shall be as many such meetings as necessary. However, the Executive Committee must compulsorily meet at least three times in a calendar year.

[SECTION] Section 2: Meetings of other committees, subcommittees, ancillary committees, departments etc.
[CLAUSE] Clause A: Each department shall call and conduct its own meetings as and when required.
[CLAUSE] Clause B: There shall be no fixed number or frequency of such meetings. However, it is a must that every department meet at least two times in a calendar year.

[SECTION] Section 3: Joint Meetings
[CLAUSE] Clause A: The Executive Committee shall organise joint meetings with all the other committees, subcommittees, ancillary committees, departments etc.
[CLAUSE] Clause B: There shall be no fixed number or frequency of such meetings. However, it is a must that such joint meeting shall be organised in the beginning of the calendar year as soon as all the other committees, subcommittees, ancillary committees, departments etc. have been formed.

[SECTION] Section 4: Conventions etc.
[CLAUSE] Clause A: Apart from celebrations like Good Friday, Annual Day, Youth Day, Mothers' Day, Fathers' Day, etc. that have already been accorded specific date in the Fellowship's year calendar, the Executive Committee shall summon or organise conventions, conferences, seminars, workshops, camps, special celebrations or any other outreach programmes as and when it deems necessary.

[SECTION] Section 5: General rule
[CLAUSE] Clause A: In any meeting, the Chair of the meeting pronounces the final decision after duly considering and taking into account all the discussions and deliberations.

[ARTICLE] Article VII
[TITLE_UNDER_ARTICLE] ORDINANCE AND EMERGENCY PROVISIONS

[SECTION] Section 1: The power to issue ordinance, interim or emergency orders shall be vested in the Executive Committee as below -
[CLAUSE] Clause A: The Chairman, in consultation with the Vice Chairman or the Secretary or any Executive Committee member, shall issue interim order(s) or take provisional decision(s) as and when the situation demands.
[CLAUSE] Clause B: Any such interim order(s) shall be approved in the next meeting of the Executive Committee and given proper record in the Secretary's record book. Such interim orders(s) etc. shall not be deemed to be an amendment of the Bylaw for the purposes of Article IX.
[CLAUSE] Clause C: If any monetary sanction accorded by the Chairman under such interim event shall be above his sanctioning power, such sanction shall be discussed in the next Executive Committee meeting and appropriately approved and endorsed.
[CLAUSE] Clause D: In case of demise of non-members like dignitaries, church officials, or anyone related to the Fellowship somehow like the owner(s) of the church premises where the Fellowship conducts its worship services till it could afford a church premise of its own, condolence thereof shall be decided on case-to-case basis by the Executive Committee.

[ARTICLE] Article VIII
[TITLE_UNDER_ARTICLE] FUNDS, RESOURCES, BUDGET AND FINANCE MANAGEMENT

[SECTION] Section 1: Management of Funds, Resources, Budgets etc. of the Fellowship
[CLAUSE] Clause A: The Fellowship manages its own funds, revenues and resources to best serve its stated aims and objectives.
[CLAUSE] Clause B: The Fellowship, through committees, decisions, and activities, drives its own funds and creates its own opportunities to raise resources and revenue according to the needs of the time and situation.
[CLAUSE] Clause C: Credits and debits of the Fellowship is solely maintained and managed by the Fellowship and no external involvement shall be entertained in respect of financial matters unless inevitably required and/or shall evidently serve the case in hand and the Fellowship better.
[CLAUSE] Clause D: The Executive Committee may call for audit, financial reports, etc., as and when it deems necessary.
[CLAUSE] Clause E: All revenues shall be credited to the Fellowship's bank account as far as practicable except for the amount of liquid cash maintained in hand by the Finance Secretary or the Treasurer.
[CLAUSE] Clause F: The Fellowship lays out its own budget(s) as per its requirement.
[CLAUSE] Clause G: If the Executive Committee feels the need to consult any expert in financial matters other than from its own members, it may do so without consulting any section or department under its aegis.

[ARTICLE] Article IX
[TITLE_UNDER_ARTICLE] AMENDMENT

[SECTION] Section 1: Subject to Article II Section 3, the Executive Committee may amend the Bylaw by way of variation or repeal of any provision or addition of any new provision in accordance with the procedure laid down in this Article -
[CLAUSE] Clause A: Any part(s) or provision(s) of the Bylaw may be subjected to amendment except its basic and impartial structure.
[CLAUSE] Clause B: The Executive Committee or any subcommittee it shall constitute for the purpose, shall deliberate and propose the amendment.
[CLAUSE] Clause C: The proposed amendment shall then be thoroughly examined and finalized by the Executive Committee.
[CLAUSE] Clause D: The finalized proposed amendment shall be circulated by the Executive Committee to all members of the Fellowship at least 1 (one week) before the date fixed for the General Body Meeting of the Fellowship (GBM) which is being convened for its ratification. The mode of such circulation shall be as decided by the Executive Committee.
[CLAUSE] Clause E: The finalized proposed amendment shall then be tabled before the General Body Meeting of the Fellowship (GBM) for its ratification through a voice vote or any such other suitable method as decided by the Executive Committee -
[SUBCLAUSE] Sub-Clause 1: If at least 50% (Fifty Percent) of the eligible voters as per Article V Section 11 Clause E who are present and voting ratify the finalized proposed amendment, the same is approved and the Bylaw shall stand amended accordingly.\n[SUBCLAUSE] Sub-Clause 2: If more than 50% (Fifty Percent) of the eligible voters as per Article V Section 11 Clause E who are present and voting do not ratify the finalized proposed amendment, the Executive Committee or any subcommittee it constituted for the purpose shall further deliberate on the specific points and reasons for such non-ratification as well as any suggestions from the GBM. The Executive Committee shall take all necessary measures and re-considerations to address such observations and suggestions of the GBM. However, if the Executive Committee again passed the finalized proposed amendment with or without incorporating any or all of the observations and suggestions of the GBM, the decision of the Executive Committee shall be final and binding and the Bylaw shall stand amended accordingly.`;


// Function to parse the full Bylaw content into an array of Song objects, one per article
const parseBylawContentIntoArticles = (fullBylawContent: string): (Omit<Song, 'id' | 'book'>)[] => {
  const articles: (Omit<Song, 'id' | 'book'>)[] = [];
  // This regex splits the string and captures the ARTICLE tag and its Roman numeral
  const articleRegex = /(\[ARTICLE\]\s*Article\s+([IVXLCDM]+))/gi;
  const parts = fullBylawContent.split(articleRegex);

  // The split operation will produce an array where:
  // - Index 0 is content before the first match (usually empty)
  // - Index 1 is the full match for the first [ARTICLE] tag (e.g., "[ARTICLE] Article I")
  // - Index 2 is the Roman numeral captured (e.g., "I")
  // - Index 3 is the content *after* the first [ARTICLE] and *before* the next [ARTICLE]
  // - Index 4 is the full match for the second [ARTICLE] tag
  // - And so on...

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    // Check if the current part is an [ARTICLE] marker
    if (part && part.startsWith('[ARTICLE]')) {
      const romanNumeral = parts[i + 1]; // The Roman numeral is the next captured group
      const arabicNumber = romanToArabicMap[romanNumeral.toUpperCase()];

      if (arabicNumber !== undefined) { // Check for valid Roman numeral conversion
        const articleTitle = `Article ${arabicNumber}`;
        // The content for this article is the part two indices after the current [ARTICLE] marker
        const articleContent = parts[i + 2] ? parts[i + 2].trim() : '';

        articles.push({
          number: arabicNumber,
          title: articleTitle,
          content: articleContent,
        });
        i += 2; // Skip the roman numeral and the content, move to the next potential [ARTICLE] marker
      }
    }
  }
  return articles;
};

// Generate the array of Bylaw articles
export const bylawData: (Omit<Song, 'id' | 'book'> & { id?: string })[] = parseBylawContentIntoArticles(rawBylawContent).map(article => ({
  ...article,
  id: generateUuid(), // Assign a unique ID to each article
}));

