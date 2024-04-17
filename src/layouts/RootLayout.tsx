import {Container, styled} from '@mui/material'
import {useRouteWithRN} from 'hooks'
import {Outlet} from 'react-router-dom'
import {PostMessageService} from 'services'
const RootLayoutContainer = styled(Container)(() => ({
	minWidth: 360,
	padding: 0,
	// backgroundColor: theme.palette.black2.main,
}))
const RootLayout = () => {
	const messageService = new PostMessageService()
	const {} = useRouteWithRN(messageService)
	const listener = (event: Event) => {}
	messageService.receive(listener)
	return (
		<RootLayoutContainer>
			<Outlet />
		</RootLayoutContainer>
	)
}
export default RootLayout
