import { useEffect, useState } from 'react';
import {
  Button,
  DmIcon,
  ImageButton,
  Section,
  Stack,
  Table,
  Tabs,
} from 'tgui-core/components';
import { useBackend } from '../backend';
import { Window } from '../layouts';
import { createLogger } from '../logging';
import { type Objective, ObjectivePrintout } from './common/Objectives';

//this is a big file so for clarity's sake i'll put comments regarding what piece of code is where.
//AYY_SC = all stuff for the scientist
//AYY_AG = all stuff for the agent

var logger = createLogger();

type Info = {
  antag_name: string;
  objectives: Objective[];
  team_name: any;
  team_members: any[];
  sub_role: string;
};

export const AntagInfoAbductor = (props) => {
  const { data } = useBackend<Info>();
  const { team_name, sub_role, antag_name, objectives } = data;

  var defaultInfoTab = sub_role.toLowerCase() === 'agent' ? 1 : 0;

  var [currentMainTab, setCurrentMainTab] = useState(defaultInfoTab);
  var [currentSubTab, setCurrentSubTab] = useState(0);

  const goToConsoleShop = () => {
    setCurrentMainTab(0);
    setCurrentSubTab(5);
  };

  const tabs = [
    {
      label: 'Abductor Scientist',
      icon: 'info',
      content: <AbductorScientistTab currentSubTab={currentSubTab} />,
    },
    {
      label: 'Abductor Agent',
      icon: 'info',
      content: <AbductorAgentTab goToScientistShop={goToConsoleShop} />,
    },
  ];
  return (
    <Window width={750} height={710}>
      <Window.Content>
        <Stack vertical fill>
          <Stack.Item height="20%">
            <BasicInfoSection team_name={team_name} />
          </Stack.Item>

          <Stack.Item>
            <Tabs fluid>
              {tabs.map((tab, index) => (
                <Tabs.Tab
                  key={index}
                  icon={tab.icon}
                  selected={currentMainTab === index}
                  onClick={() => {
                    setCurrentMainTab(index);
                    setCurrentSubTab(0);
                  }}
                >
                  {tab.label}
                </Tabs.Tab>
              ))}
            </Tabs>
          </Stack.Item>
          <Stack.Item grow>{tabs[currentMainTab].content}</Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
};

const BasicInfoSection = ({ team_name }) => {
  const { data } = useBackend<Info>();
  const { objectives, antag_name } = data;

  return (
    <Stack justify="space-evenly" height="100%" width="100%">
      <Stack.Item grow>
        <Section
          title={'You are the ' + antag_name + ' on ' + team_name}
          fill
          fontSize="14px"
        >
          <FlavorSection objectives={objectives} />
        </Section>
      </Stack.Item>
    </Stack>
  );
};

const FlavorSection = ({ objectives }) => {
  return (
    <Stack vertical={false}>
      <Stack.Item width="50%" textAlign="center" fontSize="14px">
        <Section fill scrollable={objectives.length > 2}>
          <ObjectivePrintout
            titleMessage="It is in your nature to accomplish these goals"
            objectiveTextSize="16px"
            objectives={objectives}
          />
        </Section>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item width="50%" textAlign="center">
        <Section fill flexGrow scrollable={true}>
          alien description goes here.
        </Section>
      </Stack.Item>
    </Stack>
  );
};

//AYY-SC - ALL SCIENTIST INFO BEYOND THIS POINT
const AbductorScientistTab = ({ currentSubTab }) => {
  var [currentScientistTab, setCurrentScientistTab] = useState(currentSubTab);

  const scientistTabs = [
    {
      label: 'General info',
      icon: 'info',
      content: <AbductorScientistGeneralInfoTab />,
    },
    {
      label: 'Ship machinery',
      icon: 'rocket',
      content: (
        <AbductorScientistShipmachineTab
          goToCameraTab={() => setCurrentScientistTab(3)}
          goToOrganTab={() => setCurrentScientistTab(4)}
        />
      ),
    },
    {
      label: 'Your tools',
      icon: 'wrench',
      content: <AbductorScientistToolTab />,
    },
    {
      label: 'Operating the camera',
      icon: 'video',
      content: <AbductorScientistCameraInfoTab />,
    },
    {
      label: 'Organs and experiments',
      icon: 'heart',
      content: <AbductorScientistExperimentInfoTab />,
    },
    {
      label: 'Upgraded tools',
      icon: 'shop',
      content: <AbductorScientistUpgradesTab />,
    },
  ];

  return (
    <Stack height={'100%'} vertical={false}>
      <Stack.Item width={'20%'} minWidth="20%" maxWidth="20%">
        <Tabs vertical={true} fluid>
          {scientistTabs.map((tab, index) => (
            <Tabs.Tab
              key={index}
              icon={tab.icon}
              selected={currentScientistTab === index}
              onClick={() => {
                setCurrentScientistTab(index);
              }}
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs>
      </Stack.Item>
      <Stack.Item grow>{scientistTabs[currentScientistTab].content}</Stack.Item>
    </Stack>
  );
};

const AbductorScientistGeneralInfoTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      general info tab
    </Section>
  );
};

const AbductorScientistExperimentInfoTab = () => {
  const [tab, setTab] = useState(0);

  return (
    <Stack vertical={true} height="100%">
      <Stack.Item>
        <Tabs>
          <Tabs.Tab selected={tab === 0} onClick={() => setTab(0)}>
            Surgery info
          </Tabs.Tab>
          <Tabs.Tab selected={tab === 1} onClick={() => setTab(1)}>
            Organ info
          </Tabs.Tab>
        </Tabs>
      </Stack.Item>
      <Stack.Item>
        {tab === 0 ? (
          <Section>
            <Stack vertical>
              <Stack.Item>info on surgery</Stack.Item>
              <Stack.Divider />
              <Stack.Item>
                info on organs. clarify that organs look random.
              </Stack.Item>
            </Stack>
          </Section>
        ) : (
          <Section fill scrollable>
            <AbductorOrganInfoTable />
          </Section>
        )}
      </Stack.Item>
    </Stack>
  );
  // why dont it work there :(
};

//AY_SC contains organ info and fancy randomization stuff
const AbductorOrganInfoTable = () => {
  const [organIndexes, setOrganIndexes] = useState([0, 1, 2]);

  useEffect(() => {
    const interval = setInterval(() => {
      randomIntFromInterval(0, 30);
    }, 500);

    return () => clearInterval(interval);
  });

  function randomIntFromInterval(min, max) {
    // min and max included
    const randomNumber = Math.floor(Math.random() * (max - min + 1) + min);

    const organ1Index = (randomNumber * 3) % 10;
    const organ2Index = (randomNumber * 5) % 10;
    const organ3Index = (randomNumber * 8) % 10;

    setOrganIndexes([organ2Index, organ1Index, organ3Index]);
  }

  const organIconStates = [
    'health',
    'spider',
    'slime',
    'emp',
    'species',
    'egg',
    'vent',
    'mindshock',
    'viral',
    'gland',
  ];

  const organData = [
    {
      organ_name: 'Organic replicator',
      organ_desc:
        'If organs, chest or or limbs are too damaged or robotic, they will be forcefully rejected and replacements will grow out instead. If having low blood, over 40 toxin damage, or at least 10u toxins in bloodstream, the blood will be rejected (by vomit) and replaced with healthy blood. Also rejects implants such as mindshield implants. ',
      organ_mc_uses: 3,
      organ_mc_duration: 300,
    },
    {
      organ_name: 'Araneae cloister accelerator ',
      organ_desc:
        'Makes the abductee exhale spider pheromones and spawn spiderlings. ',
      organ_mc_uses: 2,
      organ_mc_duration: 240,
    },
    {
      organ_name: 'Gastric animation galvanizer ',
      organ_desc:
        'The abductee occasionally vomits slimes. Slimes will no longer attack the abductee. ',
      organ_mc_uses: 1,
      organ_mc_duration: 240,
    },
    {
      organ_name: 'White matter randomiser ',
      organ_desc:
        'The abductee occasionally gains a random brain trauma, up to five times. The traumas can range from basic to deep-rooted',
      organ_mc_uses: 3,
      organ_mc_duration: 180,
    },
    {
      organ_name: 'Anthropmorphic transmorphosizer ',
      organ_desc:
        'Makes the abductee occasionally change appearance and species. ',
      organ_mc_uses: 7,
      organ_mc_duration: 30,
    },
    {
      organ_name: 'Roe/enzymatic synthesizer ',
      organ_desc: 'Makes the abductee lay eggs filled with random reagents',
      organ_mc_uses: 2,
      organ_mc_duration: 180,
    },
    {
      organ_name: 'Pliant cartilage enabler ',
      organ_desc:
        'Allows the abductee to crawl through vents without trouble. ',
      organ_mc_uses: 4,
      organ_mc_duration: 180,
    },
    {
      organ_name: 'Neural crosstalk uninhibitor ',
      organ_desc:
        'Makes the abductee emit a disrupting psychic wave every so often. This will either stun, cause hallucinations or deal random brain damage to people nearby. \n When targeted by a Mind Interface Device, the mind control will be transmitted to all nearby mobs instead of the gland owner. ',
      organ_mc_uses: 1,
      organ_mc_duration: 600,
    },
    {
      organ_name: 'Contamination incubator ',
      organ_desc:
        'Makes the abductee carrier of a random advanced disease - abductee is NOT affected.',
      organ_mc_uses: 1,
      organ_mc_duration: 180,
    },
    {
      organ_name: 'Electron accumulator/discharger ',
      organ_desc:
        'The abductee becomes fully immune to electric shocks. Additionally, they will randomly discharge electric bolts. ',
      organ_mc_uses: 2,
      organ_mc_duration: 90,
    },
    {
      organ_name: 'Intrinsic pharma-provider ',
      organ_desc:
        'The abductee constantly produces random chemicals inside their bloodstream. They also quickly regenerate toxin damage.',
      organ_mc_uses: 3,
      organ_mc_duration: 120,
    },
    {
      organ_name: 'Effluvium sanguine-synonym emitter ',
      organ_desc: 'The abductee randomly emits clouds of plasma. ',
      organ_mc_uses: 1,
      organ_mc_duration: 80,
    },
    {
      organ_name: 'Pseudonuclear hemo-destabilizer ',
      organ_desc:
        "Periodically randomizes the abductee's bloodtype into a random reagent. ",
      organ_mc_uses: 3,
      organ_mc_duration: 150,
    },
    {
      organ_name: 'Quantic de-observation matrix ',
      organ_desc:
        'Periodically links with a random person in view, then the abductee later swaps positions with that person. \rWhen targeted by a Mind Interface Device, the mind control will also be replicated to the linked person. ',
      organ_mc_uses: 2,
      organ_mc_duration: 120,
    },
    {
      organ_name: 'Anagraphic electro-scrambler ',
      organ_desc:
        'After it activates, makes the abductee have intrinsic all access',
      organ_mc_uses: 3,
      organ_mc_duration: 90,
    },
  ];

  return (
    <Stack>
      <Stack.Item>test</Stack.Item>
    </Stack>
  );
};
const AbductorScientistCameraInfoTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      camera info tab
    </Section>
  );
};

const AbductorScientistToolTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      tool info tab
    </Section>
  );
};

const AbductorScientistShipmachineTab = ({ goToCameraTab, goToOrganTab }) => {
  var [currentMachinePanel, setCurrentMachinePanel] = useState(0);

  const css = `.shipMachineButtons {
  width: fit-content !important;
  }`;
  const shipMachines = [
    {
      machine_name: 'Alien Telepad',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'alien-pad-idle',
      content: <AbductorScientistTelepadBox />,
    },
    {
      machine_name: 'Human Observation Console (Camera)',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'camera',
      content: <AbductorScientistCameraBox goToCameraTab={goToCameraTab} />,
    },
    {
      machine_name: 'Experimentation Machine',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'experiment-open',
      content: <AbductorScientistExperimentorBox />,
    },
    {
      machine_name: 'Replacement Organ Storage',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'dispenser',
      content: <AbductorScientistOrganBox goToOrganTab={goToOrganTab} />,
    },
    {
      machine_name: 'Limb Grower',
      icon_name: 'icons/obj/machines/limbgrower.dmi',
      icon_state: 'limbgrower_idleoff',
      content: <AbductorScientistLimbBox />,
    },
    {
      machine_name: 'Abductor Console',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'console',
      content: <AbductorScientistConsoleBox />,
    },
  ];

  return (
    <Stack vertical={true} height={'100%'}>
      <Stack.Item>
        <Section>
          This tab goes over the default tools you'll have access to as an
          Abductor Agent. Click the buttons to receive a detailed explanation.
          There are also additional tools you can buy at the console.
          <br />
        </Section>
      </Stack.Item>
      <Stack.Item>
        <Stack vertical={false}>
          <Stack.Item maxWidth="33%">
            <Section scrollable>
              <Stack
                vertical={true}
                justify="center"
                align="center"
                backgroundColor="transparent"
                wrap="wrap"
              >
                {shipMachines.map((tool, i) => (
                  <Stack.Item width="100%" key={i}>
                    <ImageButton
                      fluid={true}
                      imageSize={60}
                      dmIcon={tool.icon_name}
                      dmIconState={tool.icon_state}
                      selected={i === currentMachinePanel}
                      onClick={() => setCurrentMachinePanel(i)}
                    >
                      <div>
                        <style>{css}</style>
                        {tool.machine_name}
                      </div>
                    </ImageButton>
                  </Stack.Item>
                ))}
              </Stack>
            </Section>
          </Stack.Item>
          <Stack.Item grow>
            <Section fill scrollable>
              {shipMachines[currentMachinePanel].content}
            </Section>
          </Stack.Item>
        </Stack>
      </Stack.Item>
    </Stack>
  );
};

const AbductorScientistUpgradesTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      Upgrade shop info tab
    </Section>
  );
};

//AYY_SC - Individual info boxes for the boxes that need em
const AbductorScientistTelepadBox = () => {
  return <Section> telepad section</Section>;
};

const AbductorScientistCameraBox = ({ goToCameraTab }) => {
  return (
    <Section>
      {' '}
      camera section
      <br />
      <br />
      <Button onClick={goToCameraTab}>view tutorial</Button>
    </Section>
  );
};

const AbductorScientistExperimentorBox = () => {
  return <Section> experimentor section</Section>;
};

const AbductorScientistOrganBox = ({ goToOrganTab }) => {
  return (
    <Section>
      {' '}
      organ section
      <br />
      <br />
      <Button onClick={goToOrganTab}>view tutorial</Button>
    </Section>
  );
};

const AbductorScientistLimbBox = () => {
  return <Section> limbgrower section</Section>;
};

const AbductorScientistConsoleBox = () => {
  return <Section> shop section</Section>;
};

//AYY_AG - ALL AGENT INFO BEYOND THIS POINT
const AbductorAgentTab = ({ goToScientistShop }) => {
  var [currentAgentTab, setCurrentAgentTab] = useState(0);

  const agentTabs = [
    {
      label: 'General info',
      icon: 'info',
      content: <AbductorAgentGeneralInfoTab />,
    },
    {
      label: 'Your default toolset',
      icon: 'wrench',
      content: (
        <AbductorAgentDefaultToolTab goToScientistShop={goToScientistShop} />
      ),
    },
  ];

  return (
    <Stack height={'100%'} vertical={false}>
      <Stack.Item height={'100%'} width={'20%'}>
        <Tabs vertical={true} fluid>
          {agentTabs.map((tab, index) => (
            <Tabs.Tab
              key={index}
              icon={tab.icon}
              selected={currentAgentTab === index}
              onClick={() => {
                setCurrentAgentTab(index);
              }}
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs>
      </Stack.Item>
      <Stack.Item grow>{agentTabs[currentAgentTab].content}</Stack.Item>
    </Stack>
  );
};

const AbductorAgentGeneralInfoTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      general info tab
    </Section>
  );
};

const AbductorAgentDefaultToolTab = ({ goToScientistShop }) => {
  const abductorTools = [
    {
      tool_name: 'Adv. Baton',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'wonderprod',
      content: <AdvancedBatonInfo />,
    },
    {
      tool_name: 'Silencer',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'silencer',
      content: <SilencerInfo />,
    },
    {
      tool_name: 'Alien Pistol',
      icon_name: 'icons/obj/weapons/guns/energy.dmi',
      icon_state: 'alienpistol',
      content: <AlienPistolInfo />,
    },
    {
      tool_name: 'Agent Vest',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'vest_stealth',
      content: <AgentVestInfo />,
    },
    {
      tool_name: 'Headgear',
      icon_name: 'icons/obj/clothing/head/helmet.dmi',
      icon_state: 'alienhelmet',
      content: <HeadgearInfo />,
    },
    {
      tool_name: 'Headset',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'abductor_headset',
      content: <HeadsetInfo />,
    },
    {
      tool_name: 'Agent belt',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'belt',
      content: <AgentBeltInfo />,
    },
  ];

  const [currentAgentToolInfo, setCurrentAgentToolInfo] = useState(0);

  return (
    <Stack vertical={true} height={'100%'}>
      <Stack.Item>
        <Section>
          This tab goes over the default tools you'll have access to as an
          Abductor Agent. Click the buttons to receive a detailed explanation.
          There are also additional tools you can buy at the console.
          <br />
          <br />
          <Button onClick={goToScientistShop}>
            Click here to view said tools.
          </Button>
        </Section>
      </Stack.Item>
      <Stack.Item>
        <Section>
          <Stack
            justify="center"
            align="center"
            backgroundColor="transparent"
            wrap="wrap"
          >
            {abductorTools.map((tool, i) => (
              <Stack.Item key={i}>
                <ImageButton
                  style={{ whiteSpace: 'pre-wrap', textOverflow: 'inherit' }}
                  imageSize={68}
                  dmIcon={tool.icon_name}
                  dmIconState={tool.icon_state}
                  selected={i === currentAgentToolInfo}
                  onClick={() => setCurrentAgentToolInfo(i)}
                >
                  {tool.tool_name}
                </ImageButton>
              </Stack.Item>
            ))}
          </Stack>
        </Section>
      </Stack.Item>
      <Stack.Item grow>
        <Section fill scrollable>
          {abductorTools[currentAgentToolInfo].content}
        </Section>
      </Stack.Item>
    </Stack>
  );
};

const AdvancedBatonInfo = () => {
  return (
    <Stack vertical>
      <Stack.Item>
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        <br />
        Important to remember for this weapon: To switch modes, you want to
        press&nbsp;
        <DmIcon
          height="10px"
          icon="icons/ui/screentips/cursor_hints.dmi"
          icon_state="LMB"
        />
        &nbsp;(Left Mouse button) on your tool, while it's in your hand. You can
        also click the 'Toggle Mode' button in the upper left corner. Doing so
        should cycle modes as follows:
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="wonderprod"
            />
          </Stack.Item>
          <Stack.Item>
            The <b>stun mode</b> is the default mode your baton is in. This is
            equivalent to your standard-issue stun baton, like those pesky
            humans have! Except you don't need to activate it. Attack a crew
            member with this in hand to stun them.
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="wonderprodSleep"
            />
          </Stack.Item>
          <Stack.Item>
            The <b>sleep inducement mode</b> is the second mode your baton will
            cycle to. Use this after stunning someone, to immediately put them
            to sleep. To put someone to sleep, just click them again - much like
            you would with the stun mode.
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="wonderprodCuff"
            />
          </Stack.Item>
          <Stack.Item>
            The <b>restraining mode</b> is the third mode of your baton. It will
            cuff someone after a few seconds. Your target does not need to be
            asleep for this, but it's highly recommended your target be stunned
            and put to sleep. To cuff someone, just click them again - exactly
            like the previous two steps.
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="wonderprodProbe"
            />
          </Stack.Item>
          <Stack.Item>
            The <b>probe mode</b> is the fourth mode for your advanced baton.
            It's used to see if your target has been previously experimented on
            or not, and as such, is a valid target. This mode cycles back to{' '}
            <b>stun mode.</b>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        Another important piece of knowledge surrounding your baton, is that,
        well, you can drop it. And if you drop it, if you're not fast enough,
        the crew can steal it, disassemble it and <b>learn</b> from it. As a
        respected member of the Gleep Glorp community, you do not want this to
        happen. Fortunately, there is a solution to this conundrum!
        <br />
        <br />
        <b>Baton Recall</b>, or "Recall the Advanced Baton" is a button on the
        upper left that will summon your advanced baton to your hand. Use it if
        you ever lose track of it!
      </Stack.Item>
    </Stack>
  );
};

const SilencerInfo = () => {
  return 'silencer info';
};

const AlienPistolInfo = () => {
  return 'gun info';
};

const AgentVestInfo = () => {
  return (
    <Stack vertical>
      <Stack.Item>two modes</Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="vest_stealth"
            />
          </Stack.Item>
          <Stack.Item>
            Using this vest mode will allow you to take on form of any human
            your scientist teammate added to the database. Be careful however
            this disguise is very fragile and any damage will reveal your true
            identity. Disguise is chosen using ship-side console. This vest mode
            is more commonly used, as it allows you to be more stealthy, and is
            more useful for sneaking up to isolated targets to abduct them.
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <DmIcon
              height="50px"
              icon="icons/obj/antags/abductor.dmi"
              icon_state="vest_combat"
            />
          </Stack.Item>
          <Stack.Item>
            This mode significantly increases armor values of the vest and
            allows you to use an inbuilt anti-stun injector with a long
            cooldown. You can't maintain the disguise in this mode. Use it in a
            pinch.
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>yay :)</Stack.Item>
    </Stack>
  );
};

const HeadgearInfo = () => {
  return 'helmet info';
};

const HeadsetInfo = () => {
  return 'headset info';
};

const AgentBeltInfo = () => {
  return (
    <Stack height={'100%'} vertical={true}>
      <Stack.Item align={'center'}>
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="welder"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="screwdriver_a"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="wrench"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="crowbar"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="cutters"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="multitool"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="welder"
        />
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Section>
          Your belt contains an alien-flavoured variant on the standard Toolbox
          tools. You should be familiar with these - they work the same as your
          default welder, crowbar, screwdriver, wrench... but, since they're
          alien, they work a bit faster than usual!
        </Section>
      </Stack.Item>
    </Stack>
  );
};
