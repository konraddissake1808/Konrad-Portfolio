import Image, { StaticImageData } from 'next/image'

interface ProjectComponentProps {
  imageURL: StaticImageData;
  Title: string;
  projectDescription: string;
  TechStackIcons: (StaticImageData | string)[];
  ProjectLinks: string;
}

function ProjectComponent({ imageURL, Title, projectDescription, TechStackIcons, ProjectLinks }: ProjectComponentProps) {

  return (
    <div className='flex justify-center'>
      <div className='rounded-lg w-4/5 h-3/5 flex items-center justify-center project-component'>
        <a href={ProjectLinks}>
          <div className='flex flex-col items-center @5xl:flex-row'>
            <div className='rounded-lg mb-4 @5xl:mb-0 @5xl:mr-6 @5xl:h-full @5xl:w-[40%]'>
              <Image className='rounded-t-lg' src={imageURL} alt="" />
            </div>
            <div className='w-[90%] mb-6 @5xl:my-6 @5xl:w-[60%]'>
              <div className='mb-4'>
                <div className='mb-2 text-2xl font-space-grotesk font-semibold'>
                  <p>{Title}</p>
                </div>
                <div className='text-lg'>
                  <p>{projectDescription}</p>
                </div>
              </div>
              <div>
                <div className='flex'>
                  {TechStackIcons.map((icon, index) => (
                    <div key={index} className='flex justify-center flex-row items-center'>
                      <div className='w-6 h-6 bg-white rounded-full flex items-center justify-center overflow-hidden'>
                        <Image className='text-black w-6 h-6' alt='' src={icon}></Image>
                      </div>
                      <div className='hidden'>
                        <p>Tech Stack Icon</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
  )
}

export default ProjectComponent
