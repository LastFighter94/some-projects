with sel as (select
dv.df08_value as kust,
dv18.df08_value as pokazatel,
dv2.df08_value as product,
dv3.df08_value as mestorozhdenie,
dv4.df08_value as uchnedr,
dv5.df08_value as skvazhina,
dv6.df08_value as jan,
dv7.df08_value as feb,
dv8.df08_value as march,
dv9.df08_value as apr,
dv10.df08_value as may,
dv11.df08_value as jun,
dv12.df08_value as jul,
dv13.df08_value as aug,
dv14.df08_value as sep,
dv15.df08_value as oct,
dv16.df08_value as nov,
dv17.df08_value as dece
from df.df08_value dv
join df.df08_value as dv2
	on
	dv.df08_row_id = dv2.df08_row_id and dv2.df08_id = dv.df08_id
join df.df08_value as dv3
	on
	dv.df08_row_id = dv3.df08_row_id and dv3.df08_id = dv.df08_id
join df.df08_value as dv4
	on
	dv.df08_row_id = dv4.df08_row_id and dv4.df08_id = dv.df08_id
join df.df08_value as dv5
	on
	dv.df08_row_id = dv5.df08_row_id and dv5.df08_id = dv.df08_id
join df.df08_value as dv6
	on
	dv.df08_row_id = dv6.df08_row_id and dv6.df08_id = dv.df08_id
join df.df08_value as dv7
	on
	dv.df08_row_id = dv7.df08_row_id and dv7.df08_id = dv.df08_id
join df.df08_value as dv8
	on
	dv.df08_row_id = dv8.df08_row_id and dv8.df08_id = dv.df08_id
join df.df08_value as dv9
	on
	dv.df08_row_id = dv9.df08_row_id and dv9.df08_id = dv.df08_id
join df.df08_value as dv10
	on
	dv.df08_row_id = dv10.df08_row_id and dv10.df08_id = dv.df08_id
	join df.df08_value as dv11
	on
	dv.df08_row_id = dv11.df08_row_id and dv11.df08_id = dv.df08_id
join df.df08_value as dv12
	on
	dv.df08_row_id = dv12.df08_row_id and dv12.df08_id = dv.df08_id
join df.df08_value as dv13
	on
	dv.df08_row_id = dv13.df08_row_id and dv13.df08_id = dv.df08_id
join df.df08_value as dv14
	on
	dv.df08_row_id = dv14.df08_row_id and dv14.df08_id = dv.df08_id
join df.df08_value as dv15
	on
	dv.df08_row_id = dv15.df08_row_id and dv15.df08_id = dv.df08_id
join df.df08_value as dv16
	on
	dv.df08_row_id = dv16.df08_row_id and dv16.df08_id = dv.df08_id
join df.df08_value as dv17
	on
	dv.df08_row_id = dv17.df08_row_id and dv17.df08_id = dv.df08_id
join df.df08_value as dv18
	on
	dv.df08_row_id = dv18.df08_row_id and dv18.df08_id = dv.df08_id
where
dv.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'L')
	and dv18.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'B')
	and dv2.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'D')
	and dv3.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'F')
	and dv4.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'H')
	and dv5.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'J')
	and dv6.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'january_2024')
	and dv7.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'february_2024')
	and dv8.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'march_2024')
	and dv9.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'april_2024')
	and dv10.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'may_2024')
	and dv11.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'june_2024')
	and dv12.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'july_2024')
	and dv13.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'august_2024')
	and dv14.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'september_2024')
	and dv15.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'october_2024')
	and dv16.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'november_2024')
	and dv17.df08_attrib_id = (select df08_attrib_id from df.df08_attribute where df08_attrib_name = 'december_2024')
	and dv18.df08_value = 'Объем закачки в пласт, тыс.м3'
	and dv.df08_id=45
)
select distinct(mestorozhdenie), product, uchnedr,
1000*(sum(jan::numeric) over (partition by mestorozhdenie,uchnedr)) as jan,
1000*(sum(feb::numeric) over (partition by mestorozhdenie,uchnedr)) as feb,
1000*(sum(march::numeric) over (partition by mestorozhdenie,uchnedr)) as march,
1000*(sum(apr::numeric) over (partition by mestorozhdenie,uchnedr)) as apr,
1000*(sum(may::numeric) over (partition by mestorozhdenie,uchnedr)) as may,
1000*(sum(jun::numeric) over (partition by mestorozhdenie,uchnedr)) as jun,
1000*(sum(jul::numeric) over (partition by mestorozhdenie,uchnedr)) as jul,
1000*(sum(aug::numeric) over (partition by mestorozhdenie,uchnedr)) as aug,
1000*(sum(sep::numeric) over (partition by mestorozhdenie,uchnedr)) as sep,
1000*(sum(oct::numeric) over (partition by mestorozhdenie,uchnedr)) as oct,
1000*(sum(nov::numeric) over (partition by mestorozhdenie,uchnedr)) as nov,
1000*(sum(dece::numeric) over (partition by mestorozhdenie,uchnedr)) as dece
from sel
