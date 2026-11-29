// Picks the platform when a session starts: macOS on a Mac, the Linux implementation anywhere else (as that machine
// has it: linuxHere). system is what Claude says it runs on ($.session.info's platform: macos, linux, wsl…; '' when
// it didn't say, taken as a Mac). portable (SESSIONS_PORTABLE=1 in a test session's --settings env) uses the Linux one
// on a Mac, to try it there.
import { linux, linuxHere } from './linux'
import { macos } from './macos'
import type { Platform, Run } from './types'

export type { Me, Platform, Run, Shown } from './types'
export { linux, macos }

export async function choosePlatform(run: Run, system: string, portable: boolean): Promise<Platform> {
  return portable || (system !== '' && system !== 'macos') ? linuxHere(run) : macos
}
