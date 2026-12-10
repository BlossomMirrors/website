export class UseClipboard {
	status = $state<'success' | 'failure'>();
	#timeout: ReturnType<typeof setTimeout> | undefined;

	async copy(text: string): Promise<'success' | 'failure'> {
		let status: 'success' | 'failure';
		try {
			await navigator.clipboard.writeText(text);
			status = 'success';
		} catch {
			status = 'failure';
		}
		this.status = status;
		clearTimeout(this.#timeout);
		this.#timeout = setTimeout(() => (this.status = undefined), 2000);
		return status;
	}
}
