import dayjs from "dayjs";
import isoWeek from 'dayjs/plugin/isoWeek';
import { getDayStatus } from "../utils/getDayStatus";
dayjs.extend(isoWeek);

export function WeekProgress({ habits}) {
    dayjs.extend(isoWeek);

    const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const monday = dayjs().startOf('isoWeek');
    console.log(habits);
    

    return (
        <div>
            {
                DAYS.map((day, i)=>(
                    <button
                    key={day}
                    className={getDayStatus(habits, day,  monday.add(i, 'day').format('YYYY-MM-DD') )}
                    >
                    
                    </button>
                ) 
                )
            }
        </div>
    );
}