import { Lock } from "lucide-react";
import SittingSection from "./SettingSection";
import TogglePage from "./TogglePage";
import { useState } from "react";

const Security = () => {
	const [twoFactor, setTwoFactor] = useState(false);

	return (
		<SittingSection icon={Lock} title={"Security"}>
			<TogglePage
				label={"Two-Factor Authentication"}
				isOn={twoFactor}
				onToggle={() => setTwoFactor(!twoFactor)}
			/>
			<div className='mt-4'>
				<button
					className='bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded 
        transition duration-200
        '
				>
					Change Password
				</button>
			</div>
		</SittingSection>
	);
};
export default Security;
