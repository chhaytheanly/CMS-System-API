export function listDaySelection() {
  let date = {
    today: new Date().toISOString().split('T')[0],
    one_week_later: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
    two_week_later: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0],
    month_later: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
  };

  const setup = {
    [`ថ្ងៃនេះ (${date.today})`]: date.today,
    [`១ សប្តាហ៍ក្រោយ (${date.one_week_later})`]: date.one_week_later,
    [`២ សប្តាហ៍ក្រោយ (${date.two_week_later})`]: date.two_week_later,
    [`ខែក្រោយ (${date.month_later})`]: date.month_later,
    [`ជ្រើសរើសកាលបរិច្ឆេទ`]: '',
  };

  return setup;
}

export const dateType = () => {
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);

    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday
    startOfWeek.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const threeMonthsAgo = new Date(now);
    threeMonthsAgo.setMonth(now.getMonth() - 3);
    threeMonthsAgo.setDate(1);

    const sixMonthsAgo = new Date(now);
    sixMonthsAgo.setMonth(now.getMonth() - 6);
    sixMonthsAgo.setDate(1);

    const formatDate = (d: Date) => d.toISOString().split('T')[0].replace(/-/g, '/');

    return [
        {
            id: 1,
            name: `ថ្ងៃនេះ (${formatDate(startOfDay)})`,
            showDate: `${formatDate(startOfDay)} - ${formatDate(now)}`,
            startDate: startOfDay,
            endDate: now
        },
        {
            id: 2,
            name: `សប្តាហ៍នេះ (${formatDate(startOfWeek)} - ${formatDate(now)})`,
            showDate: `${formatDate(startOfWeek)} - ${formatDate(now)}`,
            startDate: startOfWeek,
            endDate: now
        },
        {
            id: 3,
            name: `ខែនេះ (${formatDate(startOfMonth)} - ${formatDate(now)})`,
            showDate: `${formatDate(startOfMonth)} - ${formatDate(now)}`,
            startDate: startOfMonth,
            endDate: now
        },
        {
            id: 4,
            name: `3 ខែមុន (${formatDate(threeMonthsAgo)} - ${formatDate(now)})`,
            showDate: `${formatDate(threeMonthsAgo)} - ${formatDate(now)}`,
            startDate: threeMonthsAgo,
            endDate: now
        },
        {
            id: 5,
            name: `6 ខែមុន (${formatDate(sixMonthsAgo)} - ${formatDate(now)})`,
            showDate: `${formatDate(sixMonthsAgo)} - ${formatDate(now)}`,
            startDate: sixMonthsAgo,
            endDate: now
        },
        {
            id: 6,
            name: 'ជ្រើសរើសអំឡុងពេល',
            showDate: '',
            startDate: '',
            endDate: ''
        }
    ];
};