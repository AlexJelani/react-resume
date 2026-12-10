import React from 'react';
import { Link } from 'react-router-dom';
import { company, oishiscan } from '../company';
import usePageTitle from '../usePageTitle';

const PrivacyPage: React.FC = () => {
    usePageTitle(`${oishiscan.name} Privacy Policy`);
    const email = oishiscan.supportEmail;
    return (
        <article className="section page">
            <div className="wrap narrow prose">
                <p className="eyebrow">{oishiscan.name}</p>
                <h1>Privacy Policy</h1>
                <p className="meta">Effective date: {oishiscan.policyDate}</p>
                <p>
                    OishiScan is made by {company.founder} ({company.legalName}), {company.location}. This policy
                    explains what the app collects, why, who helps us run it, and how you can delete your data.
                    The app shows no ads, and we never sell your data.
                </p>

                <h2>What we collect</h2>
                <ul>
                    <li>
                        <strong>Your account.</strong> You can use OishiScan as a guest, which gives you a random
                        ID and no name or email. If you create an account with your email, we keep your email
                        address so you can sign in on another phone. If you sign in with Google, we receive your
                        Google account's name, email address and profile photo, and show the name and photo on
                        your profile. We don't receive your Google password or anything else from your Google
                        account.
                    </li>
                    <li>
                        <strong>Photos you scan.</strong> When you scan a label, menu or dish, or add a photo of
                        the back of a pack, the photo is uploaded with it (and the barcode number, in Barcode
                        mode) and stored in your private folder so you can see it again in your log.
                    </li>
                    <li>
                        <strong>What you log and save.</strong> Your food and drink log, saved foods, scan
                        results, and the answers you give during setup (such as what you want to scan and your
                        daily calorie and macro goals).
                    </li>
                    <li>
                        <strong>How you use the app.</strong> From version 1.1.0, the app records anonymous usage
                        events, such as finishing setup, opening the scanner, a successful scan and seeing the Pro
                        screen, together with your phone's advertising ID. See{' '}
                        <a href="#usage">Usage statistics and the advertising ID</a>.
                    </li>
                    <li>
                        <strong>Your plan.</strong> Whether you have OishiScan Pro, when it ends, and how many
                        free scans you used today.
                    </li>
                </ul>

                <h2>How we use it</h2>
                <p>
                    To run the app: to read your photos, show results in English, keep your log and goals, count
                    free scans, and unlock Pro. We also use the usage events to see where people get stuck, and to
                    measure which of our own ads for OishiScan bring people who actually use it. We do not show
                    ads in the app, we do not sell your data, and your photos, log and goals are never used for
                    advertising.
                </p>

                <h2>Who helps us run the app</h2>
                <ul>
                    <li>
                        <strong>Google Sign-In</strong>, if you choose it, confirms who you are and gives us the
                        name, email and photo described above.
                    </li>
                    <li>
                        <strong>Google Firebase</strong> stores your account, log and photos. Our database and
                        storage are in Tokyo, Japan.
                    </li>
                    <li>
                        <strong>AI image reading.</strong> To read a photo, we send it through OpenRouter to an AI
                        model made by Anthropic (Claude). These services may process the photo outside Japan,
                        including in the United States. They use it only to return the result to us, not to
                        advertise to you.
                    </li>
                    <li>
                        <strong>Google Analytics for Firebase</strong> receives the usage events and the
                        advertising ID described below, and shares conversions (such as a first scan) with our{' '}
                        <strong>Google Ads</strong> account, so Google can tell which ads led to people using the
                        app.
                    </li>
                    <li>
                        <strong>RevenueCat</strong> keeps track of subscriptions. It receives your random user ID
                        and your purchase records, not your photos or your log.
                    </li>
                    <li>
                        <strong>Apple and Google</strong> handle payments. We never see your card or bank
                        details.
                    </li>
                </ul>

                <h2 id="usage">Usage statistics and the advertising ID</h2>
                <p>
                    From version 1.1.0, OishiScan uses Google Analytics for Firebase. It records which steps of
                    the app you reach (for example, finishing setup, allowing the camera, a successful scan,
                    seeing or closing the Pro screen, a purchase), basic device information (model, Android or
                    iOS version, app version, country) and your phone's advertising ID. It does not receive your
                    photos, what you scanned, your food log, your goals, your name or your email.
                </p>
                <p>
                    We use this to improve the app and to measure our own ads for OishiScan. Google processes it
                    under its own policies, and Google Analytics keeps it for up to 14 months.
                </p>
                <p>
                    You can reset or delete your advertising ID at any time. On Android, open{' '}
                    <strong>Settings → Security &amp; privacy → More privacy settings → Ads</strong> (the path
                    varies by phone). On iPhone, OishiScan does not ask to track you, so the advertising ID is
                    not shared.
                </p>

                <h2>Meal reminders</h2>
                <p>
                    Meal reminders are off unless you turn them on. They are scheduled on your phone, and your
                    reminder times stay on your phone. We don't send them from a server.
                </p>

                <h2>Camera and photos</h2>
                <p>
                    The app asks for the camera to scan food, and for your photo library only when you choose a
                    photo to scan. It does not look at other photos.
                </p>

                <h2>Keeping and deleting your data</h2>
                <p>
                    We keep your data while you use the app. To delete it, open <strong>Profile</strong>, then{' '}
                    <strong>Account</strong>, and tap <strong>Delete account</strong> (or{' '}
                    <strong>Delete my data</strong> as a guest). This deletes your log,
                    saved foods, scans, photos and goals for good. Deleting your account does not cancel a Pro
                    subscription. Cancel it in your App Store or Google Play settings.
                </p>
                <p>
                    If you no longer have the app, or you used it as a guest, see{' '}
                    <Link to="/oishiscan/delete-account">how to delete your account and data</Link> and we will
                    delete it for you.
                </p>
                <p>
                    Foods the app learned from label photos (a product's name, ingredients and nutrition) may
                    stay in our food list after you delete your account. They contain nothing that links them
                    to you.
                </p>

                <h2>What we do not collect</h2>
                <p>
                    We do not collect your contacts or your precise location, and we only have your name if you
                    sign in with Google. There are no ads in the app, and we do not sell or rent your data.
                </p>

                <h2>Your rights</h2>
                <p>
                    You can ask us what data we hold about you, ask us to correct it, or ask us to delete it. We
                    handle personal information under Japan's Act on the Protection of Personal Information.
                </p>

                <h2>Children</h2>
                <p>OishiScan is not meant for children under 13.</p>

                <h2>Changes and contact</h2>
                <p>
                    If this policy changes, we will update the date above and show a note in the app.
                    Questions: <a href={`mailto:${email}`}>{email}</a>
                </p>
            </div>
        </article>
    );
};

export default PrivacyPage;
